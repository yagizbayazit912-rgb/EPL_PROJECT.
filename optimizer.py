# Aristo's EPL - GAMSPy Optimizer
# Run: python optimizer.py
# Finds the optimal habit-solving order using mathematical optimization

try:
    from gamspy import Container, Set, Parameter, Variable, Equation, Model, Sum, Sense
    GAMSPY_AVAILABLE = True
except ImportError:
    GAMSPY_AVAILABLE = False
    print("⚠️  GAMSPy not installed. Using greedy fallback.")
    print("    To install: pip install gamspy")
    print()

import itertools

# ── DATA ────────────────────────────────────────────────────
CHARACTERS = {
    "ironman": {
        "name": "Iron Man",
        "habits": {
            "procrastination": 20, "screenTime": 70, "poorSleep": 75,
            "unhealthyEating": 40, "lackActivity": 15, "poorPosture": 30,
            "noWater": 50, "smokingDrinking": 65, "nailBiting": 10, "neglectHygiene": 10
        }
    },
    "ted": {
        "name": "Ted Mosby",
        "habits": {
            "procrastination": 60, "screenTime": 75, "poorSleep": 55,
            "unhealthyEating": 65, "lackActivity": 50, "poorPosture": 60,
            "noWater": 45, "smokingDrinking": 40, "nailBiting": 55, "neglectHygiene": 15
        }
    },
    "shelby": {
        "name": "Thomas Shelby",
        "habits": {
            "procrastination": 10, "screenTime": 5,  "poorSleep": 85,
            "unhealthyEating": 60, "lackActivity": 20, "poorPosture": 40,
            "noWater": 55, "smokingDrinking": 95, "nailBiting": 25, "neglectHygiene": 30
        }
    }
}

REDUCTIONS = {
    "poorSleep":       {"procrastination":15,"screenTime":10,"unhealthyEating":20,"lackActivity":15,"poorPosture":10,"noWater":8,"smokingDrinking":10,"nailBiting":10,"neglectHygiene":8},
    "lackActivity":    {"procrastination":10,"screenTime":5,"poorSleep":20,"unhealthyEating":15,"poorPosture":15,"noWater":12,"smokingDrinking":10,"nailBiting":5,"neglectHygiene":5},
    "smokingDrinking": {"procrastination":5,"screenTime":3,"poorSleep":15,"unhealthyEating":10,"lackActivity":3,"poorPosture":3,"noWater":5,"nailBiting":10,"neglectHygiene":8},
    "unhealthyEating": {"procrastination":5,"screenTime":3,"poorSleep":10,"lackActivity":10,"poorPosture":5,"noWater":12,"smokingDrinking":5,"nailBiting":3,"neglectHygiene":5},
    "screenTime":      {"procrastination":10,"poorSleep":15,"unhealthyEating":5,"lackActivity":3,"poorPosture":8,"noWater":3,"smokingDrinking":3,"nailBiting":5,"neglectHygiene":3},
    "procrastination": {"screenTime":10,"poorSleep":5,"unhealthyEating":5,"lackActivity":3,"poorPosture":5,"noWater":3,"smokingDrinking":3,"nailBiting":5,"neglectHygiene":8},
    "poorPosture":     {"procrastination":5,"screenTime":3,"poorSleep":5,"unhealthyEating":3,"lackActivity":5,"noWater":3,"smokingDrinking":2,"nailBiting":3,"neglectHygiene":2},
    "noWater":         {"procrastination":3,"screenTime":2,"poorSleep":5,"unhealthyEating":5,"lackActivity":5,"poorPosture":3,"smokingDrinking":3,"nailBiting":3,"neglectHygiene":5},
    "nailBiting":      {"procrastination":5,"screenTime":3,"poorSleep":2,"unhealthyEating":2,"lackActivity":2,"poorPosture":3,"noWater":2,"smokingDrinking":2,"neglectHygiene":5},
    "neglectHygiene":  {"procrastination":5,"screenTime":3,"poorSleep":2,"unhealthyEating":3,"lackActivity":2,"poorPosture":2,"noWater":3,"smokingDrinking":2,"nailBiting":5}
}

HABIT_NAMES = {
    "procrastination":"Procrastination","screenTime":"Screen Time","poorSleep":"Poor Sleep",
    "unhealthyEating":"Unhealthy Eating","lackActivity":"Lack of Activity","poorPosture":"Poor Posture",
    "noWater":"No Water","smokingDrinking":"Smoking/Drinking","nailBiting":"Nail Biting","neglectHygiene":"Neglect Hygiene"
}

# ── SIMULATION ───────────────────────────────────────────────
def simulate_order(order, base_habits):
    current = dict(base_habits)
    time = 0
    total_wait = 0
    details = []
    for habit in order:
        days = max(1, round(current[habit]))
        time += days
        total_wait += time
        details.append((habit, days, time))
        if habit in REDUCTIONS:
            for other, reduction in REDUCTIONS[habit].items():
                if other in current:
                    current[other] = max(0, current[other] - reduction)
    return total_wait, time, details

# ── GAMSPY OPTIMIZER ─────────────────────────────────────────
def optimize_with_gamspy(char_key):
    char = CHARACTERS[char_key]
    base = char["habits"]
    habits = list(base.keys())
    n = len(habits)

    print(f"\n🏛️  Running GAMSPy optimizer for {char['name']}...")
    print("=" * 55)

    m = Container()

    # Sets
    H = Set(m, name="H", records=habits, description="habits")
    P = Set(m, name="P", records=[str(i) for i in range(1, n+1)], description="positions")

    # Parameters: base duration of each habit
    dur_data = [(h, base[h]) for h in habits]
    d = Parameter(m, name="d", domain=[H], records=dur_data, description="base days")

    # Reduction matrix
    red_data = []
    for h in habits:
        if h in REDUCTIONS:
            for other, val in REDUCTIONS[h].items():
                if other in habits:
                    red_data.append((h, other, val))
    R = Parameter(m, name="R", domain=[H, H], records=red_data, description="reduction matrix")

    # Binary variable: x[h,p] = 1 if habit h is placed at position p
    x = Variable(m, name="x", domain=[H, P], type="binary")

    # Position weights for total weighted completion time
    pos_weights = [(str(p), n - p + 1) for p in range(1, n+1)]
    w = Parameter(m, name="w", domain=[P], records=pos_weights, description="position weight")

    # Objective: minimize weighted sum (approximation of total wait time)
    # Each habit at position p contributes d[h] * (n - p + 1) to total wait
    obj_eq = Equation(m, name="obj_eq", type="regular")
    total_cost = Variable(m, name="total_cost", type="free")
    obj_eq[...] = total_cost == Sum((H, P), d[H] * w[P] * x[H, P])

    # Each habit assigned to exactly one position
    one_pos = Equation(m, name="one_pos", domain=[H])
    one_pos[H] = Sum(P, x[H, P]) == 1

    # Each position has exactly one habit
    one_habit = Equation(m, name="one_habit", domain=[P])
    one_habit[P] = Sum(H, x[H, P]) == 1

    model = Model(
        m,
        name="aristo_epl",
        equations=m.getEquations(),
        problem="MIP",
        sense=Sense.MIN,
        objective=total_cost
    )

    model.solve()

    # Extract solution order
    x_vals = x.records
    assigned = {}
    for _, row in x_vals.iterrows():
        if row["level"] > 0.5:
            assigned[int(row["P"])] = row["H"]

    optimal_order = [assigned[p] for p in sorted(assigned.keys())]
    return optimal_order

# ── GREEDY FALLBACK ──────────────────────────────────────────
def greedy_order(base_habits):
    remaining = dict(base_habits)
    order = []
    keys = list(base_habits.keys())
    while keys:
        best, best_score = None, float('-inf')
        for k in keys:
            rp = sum(REDUCTIONS[k].values()) if k in REDUCTIONS else 0
            score = rp - remaining[k]
            if score > best_score:
                best_score = score
                best = k
        order.append(best)
        if best in REDUCTIONS:
            for other, r in REDUCTIONS[best].items():
                if other in remaining:
                    remaining[other] = max(0, remaining[other] - r)
        keys = [k for k in keys if k != best]
    return order

# ── SCHEDULING ALGORITHMS ────────────────────────────────────
def fcfs_order(habits): return list(habits.keys())
def sjf_order(habits):  return sorted(habits.keys(), key=lambda h: habits[h])

# ── MAIN ─────────────────────────────────────────────────────
def main():
    print("\n" + "="*55)
    print("  ⚖️   ARISTO'S EPL — Habit Optimizer")
    print("="*55)

    for char_key, char in CHARACTERS.items():
        base = char["habits"]
        print(f"\n\n{'='*55}")
        print(f"  👤  {char['name'].upper()}")
        print(f"{'='*55}")

        # Base habit values
        print("\n📊 Habit durations (days):")
        for h, v in base.items():
            bar = "█" * int(v / 5)
            print(f"  {HABIT_NAMES[h]:<22} {v:>3}d  {bar}")

        # FCFS
        fcfs = fcfs_order(base)
        fcfs_wait, fcfs_time, _ = simulate_order(fcfs, base)
        print(f"\n🚶 FCFS order:")
        print("  " + " → ".join([HABIT_NAMES[h] for h in fcfs]))
        print(f"  Total days: {fcfs_time} | Total wait: {fcfs_wait}")

        # SJF
        sjf = sjf_order(base)
        sjf_wait, sjf_time, _ = simulate_order(sjf, base)
        print(f"\n⚡ SJF order:")
        print("  " + " → ".join([HABIT_NAMES[h] for h in sjf]))
        print(f"  Total days: {sjf_time} | Total wait: {sjf_wait}")

        # Optimal (GAMSPy or greedy fallback)
        if GAMSPY_AVAILABLE:
            try:
                optimal = optimize_with_gamspy(char_key)
                method = "GAMSPy MIP"
            except Exception as e:
                print(f"  ⚠️  GAMSPy solve failed: {e}")
                print("  Falling back to greedy...")
                optimal = greedy_order(base)
                method = "Greedy fallback"
        else:
            optimal = greedy_order(base)
            method = "Greedy fallback"

        opt_wait, opt_time, opt_details = simulate_order(optimal, base)
        print(f"\n⚖️  Aristo's OPTIMAL order ({method}):")
        print("  " + " → ".join([HABIT_NAMES[h] for h in optimal]))
        print(f"  Total days: {opt_time} | Total wait: {opt_wait}")

        print(f"\n📈 Step-by-step breakdown:")
        for i, (habit, days, cum) in enumerate(opt_details, 1):
            print(f"  {i:>2}. {HABIT_NAMES[habit]:<22} {days:>3}d  (cumulative: {cum}d)")

        improvement_vs_fcfs = round((fcfs_wait - opt_wait) / fcfs_wait * 100, 1)
        improvement_vs_sjf  = round((sjf_wait  - opt_wait) / sjf_wait  * 100, 1)
        print(f"\n✅ Improvement over FCFS: {improvement_vs_fcfs}%")
        print(f"✅ Improvement over SJF:  {improvement_vs_sjf}%")

    print("\n" + "="*55)
    print("  Run complete. These results power Aristo's verdict.")
    print("="*55 + "\n")

if __name__ == "__main__":
    main()