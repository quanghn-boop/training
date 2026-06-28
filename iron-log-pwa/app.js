const {
  useState,
  useEffect,
  useCallback,
  useMemo
} = React;
const PROGRAM = [{
  id: "a",
  day: "Day A",
  name: "Squat & Push",
  focus: "Legs, chest, shoulders",
  warmup: "5 min elliptical, easy pace",
  exercises: [{
    id: "a1",
    name: "Barbell Back Squat",
    equip: "Squat rack + barbell",
    sets: 4,
    reps: "5",
    startWeight: 95,
    unit: "lb",
    rest: "2 min",
    cue: "Bar on traps, brace before you descend."
  }, {
    id: "a2",
    name: "Barbell Bench Press",
    equip: "Bench + barbell",
    sets: 4,
    reps: "5",
    startWeight: 95,
    unit: "lb",
    rest: "2 min",
    cue: "Elbows ~45°, bar to mid-chest."
  }, {
    id: "a3",
    name: "DB Overhead Press",
    equip: "Adjustable dumbbells",
    sets: 3,
    reps: "8",
    startWeight: 25,
    unit: "lb",
    rest: "90 sec",
    cue: "Press straight up, ribs down."
  }, {
    id: "a4",
    name: "Pull-Ups",
    equip: "Pull-up bar",
    sets: 3,
    reps: "AMRAP",
    startWeight: 0,
    unit: "lb",
    rest: "90 sec",
    cue: "Full hang to chin over bar. Add band or pause reps if needed."
  }, {
    id: "a5",
    name: "Plank",
    equip: "Bodyweight",
    sets: 3,
    reps: "45 sec",
    startWeight: 0,
    unit: "lb",
    rest: "60 sec",
    cue: "Ribs down, glutes on."
  }]
}, {
  id: "b",
  day: "Day B",
  name: "Hinge & Pull",
  focus: "Posterior chain, back",
  warmup: "5 min elliptical, easy pace",
  exercises: [{
    id: "b1",
    name: "Barbell Deadlift",
    equip: "Barbell",
    sets: 4,
    reps: "5",
    startWeight: 115,
    unit: "lb",
    rest: "2.5 min",
    cue: "Bar over midfoot, push the floor away."
  }, {
    id: "b2",
    name: "Barbell Bent-Over Row",
    equip: "Barbell",
    sets: 4,
    reps: "8",
    startWeight: 75,
    unit: "lb",
    rest: "90 sec",
    cue: "Flat back, pull to lower ribs."
  }, {
    id: "b3",
    name: "DB Romanian Deadlift",
    equip: "Adjustable dumbbells",
    sets: 3,
    reps: "10",
    startWeight: 30,
    unit: "lb",
    rest: "90 sec",
    cue: "Soft knees, hinge at hips, feel hamstrings stretch."
  }, {
    id: "b4",
    name: "Chin-Ups",
    equip: "Pull-up bar",
    sets: 3,
    reps: "AMRAP",
    startWeight: 0,
    unit: "lb",
    rest: "90 sec",
    cue: "Underhand grip, control the negative."
  }, {
    id: "b5",
    name: "DB Farmer Carry",
    equip: "Adjustable dumbbells",
    sets: 3,
    reps: "30 sec",
    startWeight: 35,
    unit: "lb",
    rest: "60 sec",
    cue: "Tall posture, don't lean."
  }]
}, {
  id: "c",
  day: "Day C",
  name: "Squat & Pull Accessory",
  focus: "Legs, arms, core",
  warmup: "5 min elliptical, easy pace",
  exercises: [{
    id: "c1",
    name: "Barbell Front Squat",
    equip: "Squat rack + barbell",
    sets: 4,
    reps: "6",
    startWeight: 75,
    unit: "lb",
    rest: "2 min",
    cue: "Elbows high, sit between heels."
  }, {
    id: "c2",
    name: "Bench-Supported DB Row",
    equip: "Bench + dumbbells",
    sets: 3,
    reps: "10",
    startWeight: 30,
    unit: "lb",
    rest: "75 sec",
    cue: "Chest on bench, row to hip."
  }, {
    id: "c3",
    name: "DB Bulgarian Split Squat",
    equip: "Bench + dumbbells",
    sets: 3,
    reps: "8 / leg",
    startWeight: 20,
    unit: "lb",
    rest: "90 sec",
    cue: "Rear foot on bench, drive through front heel."
  }, {
    id: "c4",
    name: "Weighted Pull-Ups or AMRAP",
    equip: "Pull-up bar",
    sets: 3,
    reps: "AMRAP",
    startWeight: 0,
    unit: "lb",
    rest: "90 sec",
    cue: "Add a dumbbell between feet once bodyweight is easy."
  }, {
    id: "c5",
    name: "DB Curl + Press",
    equip: "Adjustable dumbbells",
    sets: 3,
    reps: "10",
    startWeight: 20,
    unit: "lb",
    rest: "60 sec",
    cue: "Curl, rotate, press overhead."
  }]
}, {
  id: "d",
  day: "Day D",
  name: "Push & Engine",
  focus: "Chest, shoulders, conditioning",
  warmup: "3 min elliptical, easy pace",
  exercises: [{
    id: "d1",
    name: "Barbell Incline Press",
    equip: "Bench + barbell",
    sets: 4,
    reps: "6",
    startWeight: 85,
    unit: "lb",
    rest: "2 min",
    cue: "Set bench ~30°, bar to upper chest."
  }, {
    id: "d2",
    name: "DB Lateral Raise",
    equip: "Adjustable dumbbells",
    sets: 3,
    reps: "12",
    startWeight: 12,
    unit: "lb",
    rest: "60 sec",
    cue: "Lead with elbows, stop at shoulder height."
  }, {
    id: "d3",
    name: "Barbell Skull Crusher",
    equip: "Bench + barbell",
    sets: 3,
    reps: "10",
    startWeight: 45,
    unit: "lb",
    rest: "75 sec",
    cue: "Elbows fixed, lower to forehead."
  }, {
    id: "d4",
    name: "Dips or Push-Ups",
    equip: "Bench / bodyweight",
    sets: 3,
    reps: "AMRAP",
    startWeight: 0,
    unit: "lb",
    rest: "75 sec",
    cue: "Full range, control the descent."
  }, {
    id: "d5",
    name: "Elliptical Intervals",
    equip: "Elliptical",
    sets: 6,
    reps: "1 min hard / 1 min easy",
    startWeight: 0,
    unit: "lb",
    rest: "—",
    cue: "Push pace on the hard minute, recover on the easy minute."
  }]
}];
const DIFFICULTY_OPTIONS = [{
  id: "easy",
  label: "Too easy",
  short: "Easy",
  color: "#8A8378"
}, {
  id: "right",
  label: "Right level",
  short: "Good",
  color: "#3D6B52"
}, {
  id: "hard",
  label: "Too hard",
  short: "Hard",
  color: "#A33B2B"
}];
const LOG_KEY = "ironlog:sessions";
const WEIGHTS_KEY = "ironlog:current-weights";
function loadSessions() {
  try {
    const v = localStorage.getItem(LOG_KEY);
    return v ? JSON.parse(v) : [];
  } catch {
    return [];
  }
}
function saveSessions(sessions) {
  try {
    localStorage.setItem(LOG_KEY, JSON.stringify(sessions));
  } catch (e) {
    console.error("Failed to save sessions", e);
  }
}
function loadWeights() {
  try {
    const v = localStorage.getItem(WEIGHTS_KEY);
    return v ? JSON.parse(v) : {};
  } catch {
    return {};
  }
}
function saveWeights(weights) {
  try {
    localStorage.setItem(WEIGHTS_KEY, JSON.stringify(weights));
  } catch (e) {
    console.error("Failed to save weights", e);
  }
}
function todayLabel() {
  return new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric"
  });
}
function suggestNextWeight(history, exerciseId, fallback) {
  const entries = history.flatMap(s => s.exercises.filter(e => e.exerciseId === exerciseId).map(e => ({
    ...e,
    date: s.date
  }))).sort((a, b) => new Date(b.date) - new Date(a.date));
  if (entries.length === 0) return fallback;
  const last = entries[0];
  const sets = last.sets || [];
  if (sets.length === 0) return last.weight ?? fallback;
  const hardCount = sets.filter(s => s.difficulty === "hard").length;
  const easyCount = sets.filter(s => s.difficulty === "easy").length;
  const w = last.weight ?? fallback;
  if (w === 0) return 0;
  if (hardCount >= 2) return w;
  if (easyCount === sets.length) return Math.round((w + w * 0.05) / 5) * 5;
  if (hardCount === 0) return Math.round((w + 2.5) * 2) / 2;
  return w;
}
function PlateStack({
  weight,
  unit
}) {
  if (!weight || weight <= 0) {
    return /*#__PURE__*/React.createElement("div", {
      className: "plate-stack plate-stack--empty",
      "aria-hidden": "true"
    });
  }
  const barWeight = unit === "kg" ? 20 : 45;
  const perSide = Math.max(0, (weight - barWeight) / 2);
  const plateSizes = unit === "kg" ? [20, 15, 10, 5, 2.5, 1.25] : [45, 35, 25, 10, 5, 2.5];
  let remaining = perSide;
  const plates = [];
  for (const size of plateSizes) {
    while (remaining >= size - 0.01 && plates.length < 7) {
      plates.push(size);
      remaining -= size;
    }
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "plate-stack",
    role: "img",
    "aria-label": `${weight} ${unit} loaded`
  }, /*#__PURE__*/React.createElement("div", {
    className: "plate-stack__bar"
  }), plates.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "plate-stack__plate",
    style: {
      height: `${18 + Math.min(p, 45) * 0.5}px`,
      opacity: 1 - i * 0.06
    }
  })));
}
function SetRow({
  setIndex,
  weight,
  unit,
  reps,
  repsTarget,
  difficulty,
  onUpdate,
  done
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `set-row ${done ? "set-row--done" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "set-row__index"
  }, setIndex + 1), /*#__PURE__*/React.createElement("div", {
    className: "set-row__field"
  }, /*#__PURE__*/React.createElement("label", {
    className: "set-row__label"
  }, "Weight"), /*#__PURE__*/React.createElement("div", {
    className: "set-row__input-wrap"
  }, /*#__PURE__*/React.createElement("input", {
    type: "number",
    inputMode: "decimal",
    className: "set-row__input",
    value: weight,
    onChange: e => onUpdate({
      weight: e.target.value === "" ? "" : Number(e.target.value)
    })
  }), /*#__PURE__*/React.createElement("span", {
    className: "set-row__unit"
  }, unit))), /*#__PURE__*/React.createElement("div", {
    className: "set-row__field"
  }, /*#__PURE__*/React.createElement("label", {
    className: "set-row__label"
  }, "Reps"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    className: "set-row__input set-row__input--reps",
    placeholder: repsTarget,
    value: reps,
    onChange: e => onUpdate({
      reps: e.target.value
    })
  })), /*#__PURE__*/React.createElement("div", {
    className: "set-row__difficulty",
    role: "group",
    "aria-label": "How did that set feel"
  }, DIFFICULTY_OPTIONS.map(opt => /*#__PURE__*/React.createElement("button", {
    key: opt.id,
    type: "button",
    className: `diff-pill ${difficulty === opt.id ? "diff-pill--active" : ""}`,
    style: difficulty === opt.id ? {
      background: opt.color,
      borderColor: opt.color
    } : {},
    onClick: () => onUpdate({
      difficulty: opt.id
    }),
    "aria-pressed": difficulty === opt.id
  }, opt.short))));
}
function ExerciseCard({
  exercise,
  data,
  onChangeSet,
  onAddSet
}) {
  const completedSets = data.sets.filter(s => s.difficulty || s.reps).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "exercise-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "exercise-card__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "exercise-card__title-block"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "exercise-card__title"
  }, exercise.name), /*#__PURE__*/React.createElement("p", {
    className: "exercise-card__equip"
  }, exercise.equip)), /*#__PURE__*/React.createElement(PlateStack, {
    weight: Number(data.weight) || 0,
    unit: exercise.unit
  })), /*#__PURE__*/React.createElement("p", {
    className: "exercise-card__cue"
  }, exercise.cue), /*#__PURE__*/React.createElement("div", {
    className: "exercise-card__meta"
  }, /*#__PURE__*/React.createElement("span", null, exercise.sets, " sets × ", exercise.reps), /*#__PURE__*/React.createElement("span", {
    className: "exercise-card__dot"
  }, "·"), /*#__PURE__*/React.createElement("span", null, "Rest ", exercise.rest), /*#__PURE__*/React.createElement("span", {
    className: "exercise-card__dot"
  }, "·"), /*#__PURE__*/React.createElement("span", {
    className: "exercise-card__progress"
  }, completedSets, "/", data.sets.length, " logged")), /*#__PURE__*/React.createElement("div", {
    className: "set-list"
  }, data.sets.map((s, i) => /*#__PURE__*/React.createElement(SetRow, {
    key: i,
    setIndex: i,
    weight: s.weight,
    unit: exercise.unit,
    reps: s.reps,
    repsTarget: exercise.reps,
    difficulty: s.difficulty,
    done: Boolean(s.difficulty),
    onUpdate: patch => onChangeSet(exercise.id, i, patch)
  }))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "add-set-btn",
    onClick: () => onAddSet(exercise.id)
  }, "+ Add set"));
}
function HistoryView({
  sessions,
  onDelete
}) {
  if (sessions.length === 0) {
    return /*#__PURE__*/React.createElement("div", {
      className: "empty-state"
    }, /*#__PURE__*/React.createElement("p", {
      className: "empty-state__title"
    }, "No sessions logged yet"), /*#__PURE__*/React.createElement("p", {
      className: "empty-state__body"
    }, "Finish a workout on the Today tab and it lands here."));
  }
  const sorted = [...sessions].map((s, i) => ({
    ...s,
    _idx: i
  })).sort((a, b) => new Date(b.date) - new Date(a.date));
  return /*#__PURE__*/React.createElement("div", {
    className: "history-list"
  }, sorted.map(s => {
    const totalSets = s.exercises.reduce((acc, e) => acc + e.sets.length, 0);
    const hardSets = s.exercises.reduce((acc, e) => acc + e.sets.filter(x => x.difficulty === "hard").length, 0);
    return /*#__PURE__*/React.createElement("div", {
      className: "history-card",
      key: s._idx
    }, /*#__PURE__*/React.createElement("div", {
      className: "history-card__head"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
      className: "history-card__day"
    }, s.dayName), /*#__PURE__*/React.createElement("p", {
      className: "history-card__date"
    }, new Date(s.date).toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "history-card__stat"
    }, /*#__PURE__*/React.createElement("span", {
      className: "history-card__stat-num"
    }, totalSets), /*#__PURE__*/React.createElement("span", {
      className: "history-card__stat-label"
    }, "sets"))), /*#__PURE__*/React.createElement("div", {
      className: "history-card__exercises"
    }, s.exercises.map((e, i) => /*#__PURE__*/React.createElement("div", {
      className: "history-card__exercise",
      key: i
    }, /*#__PURE__*/React.createElement("span", {
      className: "history-card__exercise-name"
    }, e.name), /*#__PURE__*/React.createElement("span", {
      className: "history-card__exercise-detail"
    }, e.sets.length, " × ", e.weight > 0 ? `${e.weight}${e.unit}` : "BW")))), hardSets > 0 && /*#__PURE__*/React.createElement("p", {
      className: "history-card__flag"
    }, hardSets, " set", hardSets > 1 ? "s" : "", " flagged too hard — consider holding weight next time."), /*#__PURE__*/React.createElement("button", {
      className: "history-card__delete",
      onClick: () => onDelete(s._idx)
    }, "Delete entry"));
  }));
}
function ProgressView({
  sessions
}) {
  const lifts = useMemo(() => {
    const map = {};
    sessions.forEach(s => {
      s.exercises.forEach(e => {
        if (!e.weight || e.weight <= 0) return;
        if (!map[e.exerciseId]) map[e.exerciseId] = {
          name: e.name,
          points: []
        };
        map[e.exerciseId].points.push({
          date: s.date,
          weight: e.weight
        });
      });
    });
    Object.values(map).forEach(l => l.points.sort((a, b) => new Date(a.date) - new Date(b.date)));
    return Object.values(map).filter(l => l.points.length > 0);
  }, [sessions]);
  if (lifts.length === 0) {
    return /*#__PURE__*/React.createElement("div", {
      className: "empty-state"
    }, /*#__PURE__*/React.createElement("p", {
      className: "empty-state__title"
    }, "Nothing to chart yet"), /*#__PURE__*/React.createElement("p", {
      className: "empty-state__body"
    }, "Log a few barbell or dumbbell sessions to see load trends."));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "progress-list"
  }, lifts.map((lift, i) => {
    const max = Math.max(...lift.points.map(p => p.weight));
    const min = Math.min(...lift.points.map(p => p.weight));
    const range = max - min || 1;
    const first = lift.points[0].weight;
    const last = lift.points[lift.points.length - 1].weight;
    const delta = last - first;
    return /*#__PURE__*/React.createElement("div", {
      className: "progress-card",
      key: i
    }, /*#__PURE__*/React.createElement("div", {
      className: "progress-card__head"
    }, /*#__PURE__*/React.createElement("span", {
      className: "progress-card__name"
    }, lift.name), /*#__PURE__*/React.createElement("span", {
      className: `progress-card__delta ${delta > 0 ? "progress-card__delta--up" : delta < 0 ? "progress-card__delta--down" : ""}`
    }, delta > 0 ? "+" : "", delta)), /*#__PURE__*/React.createElement("div", {
      className: "progress-card__chart"
    }, lift.points.map((p, j) => {
      const h = 8 + (p.weight - min) / range * 40;
      return /*#__PURE__*/React.createElement("div", {
        key: j,
        className: "progress-card__bar",
        style: {
          height: `${h}px`
        },
        title: `${p.weight} on ${new Date(p.date).toLocaleDateString()}`
      });
    })), /*#__PURE__*/React.createElement("div", {
      className: "progress-card__range"
    }, /*#__PURE__*/React.createElement("span", null, min), /*#__PURE__*/React.createElement("span", null, max)));
  }));
}
function InstallBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    const dismissed = localStorage.getItem('ironlog:install-dismissed');
    if (isIOS && !isStandalone && !dismissed) setVisible(true);
  }, []);
  if (!visible) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "install-banner"
  }, /*#__PURE__*/React.createElement("span", null, "Add Iron Log to your Home Screen: tap Share, then \"Add to Home Screen\"."), /*#__PURE__*/React.createElement("button", {
    className: "install-banner__close",
    onClick: () => {
      setVisible(false);
      localStorage.setItem('ironlog:install-dismissed', '1');
    },
    "aria-label": "Dismiss"
  }, "×"));
}
function App() {
  const [tab, setTab] = useState("today");
  const [dayId, setDayId] = useState(PROGRAM[0].id);
  const [sessions, setSessions] = useState(() => loadSessions());
  const [currentWeights, setCurrentWeights] = useState(() => loadWeights());
  const [draft, setDraft] = useState({});
  const [savedFlash, setSavedFlash] = useState(false);
  const day = PROGRAM.find(d => d.id === dayId);
  useEffect(() => {
    const next = {};
    day.exercises.forEach(ex => {
      const suggested = suggestNextWeight(sessions, ex.id, currentWeights[ex.id] ?? ex.startWeight);
      next[ex.id] = {
        weight: suggested,
        sets: Array.from({
          length: ex.sets
        }, () => ({
          weight: suggested,
          reps: "",
          difficulty: null
        }))
      };
    });
    setDraft(next);
  }, [dayId]);
  const handleChangeSet = useCallback((exerciseId, setIdx, patch) => {
    setDraft(prev => {
      const ex = prev[exerciseId];
      const sets = ex.sets.map((s, i) => i === setIdx ? {
        ...s,
        ...patch
      } : s);
      let weight = ex.weight;
      if (patch.weight !== undefined && setIdx === 0) weight = patch.weight;
      return {
        ...prev,
        [exerciseId]: {
          ...ex,
          sets,
          weight
        }
      };
    });
  }, []);
  const handleAddSet = useCallback(exerciseId => {
    setDraft(prev => {
      const ex = prev[exerciseId];
      const lastWeight = ex.sets[ex.sets.length - 1]?.weight ?? ex.weight;
      return {
        ...prev,
        [exerciseId]: {
          ...ex,
          sets: [...ex.sets, {
            weight: lastWeight,
            reps: "",
            difficulty: null
          }]
        }
      };
    });
  }, []);
  const handleFinishWorkout = useCallback(() => {
    const exercisesLogged = day.exercises.map(ex => {
      const d = draft[ex.id];
      const loggedSets = d.sets.filter(s => s.reps || s.difficulty);
      if (loggedSets.length === 0) return null;
      return {
        exerciseId: ex.id,
        name: ex.name,
        weight: Number(d.weight) || 0,
        unit: ex.unit,
        sets: loggedSets
      };
    }).filter(Boolean);
    if (exercisesLogged.length === 0) return;
    const session = {
      date: new Date().toISOString(),
      dayId: day.id,
      dayName: `${day.day} · ${day.name}`,
      exercises: exercisesLogged
    };
    const nextSessions = [...sessions, session];
    setSessions(nextSessions);
    saveSessions(nextSessions);
    const nextWeights = {
      ...currentWeights
    };
    exercisesLogged.forEach(e => {
      nextWeights[e.exerciseId] = e.weight;
    });
    setCurrentWeights(nextWeights);
    saveWeights(nextWeights);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2200);
  }, [day, draft, sessions, currentWeights]);
  const handleDeleteSession = useCallback(idx => {
    setSessions(prev => {
      const next = prev.filter((_, i) => i !== idx);
      saveSessions(next);
      return next;
    });
  }, []);
  const loggedCount = day && draft && Object.keys(draft).length ? day.exercises.filter(ex => draft[ex.id]?.sets.some(s => s.reps || s.difficulty)).length : 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "app"
  }, /*#__PURE__*/React.createElement(InstallBanner, null), /*#__PURE__*/React.createElement("header", {
    className: "app-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "app-header__brand"
  }, /*#__PURE__*/React.createElement("span", {
    className: "app-header__mark"
  }, "⊟"), /*#__PURE__*/React.createElement("span", {
    className: "app-header__name"
  }, "IRON LOG")), /*#__PURE__*/React.createElement("nav", {
    className: "app-header__tabs",
    role: "tablist"
  }, [{
    id: "today",
    label: "Today"
  }, {
    id: "history",
    label: "History"
  }, {
    id: "progress",
    label: "Progress"
  }].map(t => /*#__PURE__*/React.createElement("button", {
    key: t.id,
    role: "tab",
    "aria-selected": tab === t.id,
    className: `app-header__tab ${tab === t.id ? "app-header__tab--active" : ""}`,
    onClick: () => setTab(t.id)
  }, t.label)))), /*#__PURE__*/React.createElement("main", {
    className: "app-main"
  }, tab === "today" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("p", {
    className: "hero__date"
  }, todayLabel()), /*#__PURE__*/React.createElement("div", {
    className: "hero__day-select"
  }, PROGRAM.map(d => /*#__PURE__*/React.createElement("button", {
    key: d.id,
    className: `hero__day-btn ${dayId === d.id ? "hero__day-btn--active" : ""}`,
    onClick: () => setDayId(d.id)
  }, d.day))), /*#__PURE__*/React.createElement("h1", {
    className: "hero__title"
  }, day.name), /*#__PURE__*/React.createElement("p", {
    className: "hero__focus"
  }, day.focus), /*#__PURE__*/React.createElement("p", {
    className: "hero__warmup"
  }, "Warm-up — ", day.warmup)), /*#__PURE__*/React.createElement("section", {
    className: "exercise-list"
  }, day.exercises.map(ex => draft[ex.id] ? /*#__PURE__*/React.createElement(ExerciseCard, {
    key: ex.id,
    exercise: ex,
    data: draft[ex.id],
    onChangeSet: handleChangeSet,
    onAddSet: handleAddSet
  }) : null)), /*#__PURE__*/React.createElement("div", {
    className: "finish-bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "finish-bar__status"
  }, savedFlash ? /*#__PURE__*/React.createElement("span", {
    className: "finish-bar__saved"
  }, "Workout saved") : /*#__PURE__*/React.createElement("span", null, loggedCount, "/", day.exercises.length, " exercises logged")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "finish-bar__btn",
    onClick: handleFinishWorkout
  }, "Finish workout"))), tab === "history" && /*#__PURE__*/React.createElement("section", {
    className: "page-section"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "page-section__title"
  }, "History"), /*#__PURE__*/React.createElement(HistoryView, {
    sessions: sessions,
    onDelete: handleDeleteSession
  })), tab === "progress" && /*#__PURE__*/React.createElement("section", {
    className: "page-section"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "page-section__title"
  }, "Progress"), /*#__PURE__*/React.createElement(ProgressView, {
    sessions: sessions
  }))));
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(/*#__PURE__*/React.createElement(App, null));