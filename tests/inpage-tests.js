// Extracted from index.html for faster production load & cleaner separation.
// Loaded lazily via BallFight.loadTests() or when ?test is present in URL.
(function registerInpageTests() {

// tests.js
function runPatchTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push("PASS · " + o);
      },
      eq = (e, a) => Math.abs(e - a) < 1e-6,
      setup = (e = ["akaza", "tanjiro"]) => {
        (resetState(
          e.map((e, a) =>
            makeActor(
              CHARACTER_DATABASE.findIndex((a) => a.id === e),
              a,
            ),
          ),
        ),
          (manual = !0),
          (mode = 2),
          (stormUntil = 0),
          (nextStorm = nextPotion = 1 / 0));
        for (const [e, a] of actors.entries())
          ((a.x = 6 * e),
            (a.z = 0),
            (a.dx = 1),
            (a.dz = 0),
            (a.hp = a.maxHp = 1e4),
            (a.d = { ...a.d, speed: 0 }));
        return actors;
      },
      advance = (e) => {
        for (let a = 0; a < Math.round(e / STEP); a++) step(STEP, !1);
      };
    (check(1200 === CHARACTER_DATABASE.find((e) => "luffy" === e.id).maxHp, "루피 최대HP1200"),
      check(1100 === CHARACTER_DATABASE.find((e) => "naoya" === e.id).maxHp, "나오야 최대HP1100"),
      check(70 === CHARACTER_DATABASE.find((e) => "gojo" === e.id).maxMp, "고죠 최대MP70"));
    let [a, o] = setup();
    ((a.hp = 9e3),
      (a.mp = a.d.maxMp),
      check(castSkill(a, !1), "아카자 공식 시전"),
      (t = 0.71),
      runDueEvents(),
      check(
        6 === extraShots.length &&
          extraShots.every(
            (e) => "blueFlame" === e.kind && 50 === e.damage && 40 === e.remaining && e.speed === 50 && e.dx > 0,
          ),
        "공식 전방 파란불꽃6·거리40·개당50",
      ),
      (o.x = 0.5),
      updateExtraShots(STEP),
      settle(),
      check(9850 === o.hp, "공식 6불꽃 중 상대별 최대150"),
      updateExtraShots(STEP),
      settle(),
      check(9850 === o.hp, "공식 한 불꽃 재적중 없음"));
    for (let e = 1; e <= 5; e++)
      ((t = e), runDueEvents(), settle(), check(a.hp === 9e3 + 7 * e, "공식 초당HP7 회복 " + e));
    ((t = 6),
      runDueEvents(),
      settle(),
      check(9035 === a.hp, "공식 5초 이후 회복 종료"),
      ([a, o] = setup()),
      useDestructiveDeathAirType(a, o, { x: o.x, z: o.z }),
      (t = 0.71),
      runDueEvents(),
      (extraShots = extraShots.slice(0, 1)),
      (o.x = 0.5),
      updateExtraShots(STEP),
      settle(),
      check(9950 === o.hp, "불꽃 1개 피해50"),
      ([a, o] = setup()),
      (a.hp = 9e3),
      (o.x = 14),
      (a.sp = a.d.maxSp),
      check((useCompassNeedleDisorder(a),true), "아카자 나침 시전"),
      advance(0.99),
      check(0 === a.x && 9e3 === a.hp && 0 === speedOf(a), "나침 1초 준비·정지"),
      advance(0.01),
      check(9090 === a.hp && 70 === a.dash?.damage, "1초 종료 HP90 회복 후 첫 돌진70"),
      advance(2.1));
    const n = skillEventLog.filter(
      (e) => "COMPASS_NEEDLE_DISORDER" === e.type && "dash" === e.phase,
    );
    (check(3 === n.length && n.every((e, a) => eq(e.time, a + 1)), "나침 1·2·3초에 3회 돌진"),
      ([a, o] = setup()),
      (o.x = 6),
      useCompassNeedleDisorder(a),
      (t = 1),
      runDueEvents(),
      settle(),
      advanceActors(0.1),
      settle(),
      check(9930 === o.hp, "나침 돌진 실제 적중70"),
      ([a, o] = setup(["akaza", "tanjiro", "tanjiro"])));
    const s = actors[2];
    ((o.x = 8),
      (s.x = 8.41),
      useCompassNeedleDisorder(a),
      events.find((e) => eq(e.at, 2)).fn(),
      settle(),
      check(9975 === o.hp && 1e4 === s.hp, "나침 반경7.2·피해25·범위 밖 무피해"),
      ([a, o] = setup()),
      useCompassNeedleDisorder(a));
    let i = !0;
    for (let e = 1; e <= 5; e += 0.5)
      ((t = e),
        runDueEvents(),
        settle(),
        (i &&= o.hp === 1e4 - 25 * Math.max(0, Math.floor(e) - 1)));
    (check(i && 9900 === o.hp, "나침 준비 후 초당25·4초간100·중간 중복 없음"),
      ([a, o] = setup(["denji", "tanjiro"])),
      useSharkRider(a),
      check(90 === collisionDamage(a) && 0.3 === reduction(a), "덴지 스페셜 충돌90·감소30%"),
      hurt(o, a, 100),
      settle(),
      check(9930 === a.hp, "덴지 실제 수신 피해70"),
      ([a, o] = setup(["gojo", "tanjiro"])));
    for (const [e, o, n] of [
      [69.99, 80, !1],
      [70, 69.99, !1],
      [70, 70, !0],
      [70, 100, !0],
      [70, 100.01, !1],
      [70, 150, !1],
    ])
      ((a.mp = e),
        (a.sp = o),
        check(hollowPurpleReady(a) === n, "무라사키 조건 MP" + e + " SP" + o));
    ((a.mp = 70),
      (a.sp = 80),
      check(castHollowPurple(a) && 0 === a.mp && 0 === a.sp, "무라사키 자원 전부 소모"),
      ([a, o] = setup(["law", "tanjiro", "tanjiro"])),
      (a.x = -12),
      (o.x = 0));
    const r = actors[2];
    r.x = 12;
    const l = Math.random;
    Math.random = () => 0;
    try {
      useRoom(a);
    } finally {
      Math.random = l;
    }
    let c = lawRooms[0];
    (check(
      6 === TRIO_CONFIG.roomHalf && c.target === o && roomContains(c, o) && !roomContains(c, a),
      "룸 한변12·대상만 구속",
    ),
      (o.sp = 0),
      spGain(o, 8),
      check(8 === o.sp, "룸 안 일반 충돌SP는 감소 없음"),
      (o.sp = 0),
      (o.x = c.x + 6 - R + 0.1),
      (o.dx = 1),
      enforceRooms(o),
      settle(),
      check(9990 === o.hp && 1.5 === o.sp && -1 === o.dx, "룸 안 적 벽 피해10·SP절반"),
      enforceRooms(o),
      settle(),
      check(9990 === o.hp && 1.5 === o.sp, "룸 안 벽 지속 접촉 중복 없음"),
      (r.x = c.x + 6 + R - 0.1),
      (r.z = c.z),
      (r.dx = -1),
      (r.sp = 0),
      enforceRooms(r),
      settle(),
      check(
        9990 === r.hp && 1.5 === r.sp && 1 === r.dx && eq(r.x, c.x + 6 + R),
        "룸 밖 적 벽 피해10·SP절반·진입금지",
      ),
      enforceRooms(r),
      settle(),
      check(9990 === r.hp && 1.5 === r.sp, "룸 밖 벽 지속 접촉 중복 없음"),
      (a.x = c.x - 6 - R + 0.1),
      (a.z = c.z),
      (a.dx = 1),
      (a.sp = 0),
      (a.hp = 9900),
      enforceRooms(a),
      settle(),
      check(9910 === a.hp && 3 === a.sp && !roomContains(c, a), "룸 밖 로 벽 HP10 회복·정상SP"),
      (a.hp = 9999),
      (a.x = c.x - 6 - R + 0.1),
      (a.dx = 1),
      enforceRooms(a),
      settle(),
      check(1e4 === a.hp, "룸 회복 최대HP 제한"),
      (a.x = -12),
      (a.z = 0),
      (o.x = 0),
      (o.z = 0));
    const h = a.x,
      d = a.z,
      u = o.x,
      m = o.z;
    Math.random = () => 0;
    try {
      useShambles(a);
    } finally {
      Math.random = l;
    }
    (settle(),
      check(
        c.target === a && a.x === u && a.z === m && o.x === h && o.z === d,
        "샴블즈 로·대상 좌표 정확히 교환",
      ),
      (a.hp = 9900),
      (a.sp = 0),
      (a.x = c.x + 6 - R + 0.1),
      (a.dx = 1),
      enforceRooms(a),
      settle(),
      check(9910 === a.hp && 3 === a.sp && -1 === a.dx, "룸 안 로 벽 HP10 회복·정상SP"),
      (Math.random = () => 0));
    try {
      useShambles(a);
    } finally {
      Math.random = l;
    }
    (settle(),
      check(
        c.target === o && !roomContains(c, a) && roomContains(c, o),
        "샴블즈 재교환·상대 재구속",
      ),
      (o.hp = 1e4),
      (o.sp = 0),
      (o.x = c.x + 6 - R + 0.1),
      (o.z = c.z + 6 - R + 0.1),
      (o.dx = o.dz = Math.SQRT1_2),
      enforceRooms(o),
      settle(),
      check(9990 === o.hp && 1.5 === o.sp, "룸 꼭짓점 두 벽 충돌은1회"),
      (a.x = c.x - 6 - R + 0.1),
      (a.dx = 1),
      (a.hp = 9900),
      (a.sp = 0),
      (t = c.until),
      enforceRooms(a),
      settle(),
      check(9900 === a.hp && 0 === a.sp, "룸 만료 후 벽효과 없음"),
      ([a, o] = setup(["law", "tanjiro"])),
      (a.x = -12),
      (o.x = 0),
      useRoom(a),
      (a.hp = 0),
      settle(),
      check(!lawRooms.length, "룸 소유자 사망 정리"));
    for (const e of [
      ["akaza", "law", "gojo", "denji"],
      ["naoya", "law", "akaza", "megumi"],
    ]) {
      (setup(e), (manual = !1));
      for (const e of actors)
        ((e.hp = e.maxHp = 1e5),
          (e.d = { ...e.d, speed: CHARACTER_DATABASE.find((a) => a.id === e.d.id).speed }),
          (e.x = 9 * (e.slot % 2 ? 1 : -1)),
          (e.z = 9 * (e.slot < 2 ? 1 : -1)));
      for (let e = 0; e < 7200; e++) {
        if (e % 120 == 0) for (const e of actors) spGain(e, 15);
        step(STEP, !0);
      }
      check(
        actors.every(
          (e) =>
            Number.isFinite(e.hp) &&
            Number.isFinite(e.x) &&
            Math.abs(e.x) <= W / 2 - R + 1e-5 &&
            Math.abs(e.z) <= H / 2 - R + 1e-5 &&
            e.mp <= e.d.maxMp &&
            e.sp <= e.d.maxSp,
        ),
        "패치4인60초 자동전투 " + e.join("/"),
      );
    }
    return (clearJjk(), e);
  });
}

function runTrioTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push("PASS · " + o);
      },
      eq = (e, a) => Math.abs(e - a) < 1e-6,
      setup = (e = ["naoya", "tanjiro"]) => {
        (resetState(
          e.map((e, a) =>
            makeActor(
              CHARACTER_DATABASE.findIndex((a) => a.id === e),
              a,
            ),
          ),
        ),
          (stormUntil = 0),
          (nextStorm = nextPotion = 1 / 0),
          (manual = !0),
          (mode = 2));
        for (const [e, a] of actors.entries())
          ((a.x = 8 * e - 8),
            (a.z = 0),
            (a.hp = a.maxHp = 1e4),
            (a.dx = 1),
            (a.dz = 0),
            (a.d = { ...a.d, speed: 0 }));
        return actors;
      },
      advance = (e) => {
        for (let a = 0; a < Math.round(e / STEP); a++) step(STEP, !1);
      };
    (check(
      120 === CHARACTER_DATABASE.find((e) => "sasuke" === e.id).maxSp,
      "사스케 SP 120",
    ),
      check(
        "1100/20/120/40/65,1200/70/150/48/45,1100/74/144/45/35" ===
          ["naoya", "gojo", "law"].map((id) => CHARACTER_DATABASE.find((character) => character.id === id))
            .map((e) => [e.maxHp, e.maxMp, e.maxSp, e.baseDamage, e.speed].join("/"))
            .join(","),
        "3명 능력치",
      ));
    let [a, o] = setup(["naoya", "naoya"]);
    ((a.mp = 20),
      check(castSkill(a, !1) && 0 === a.mp && 1 === projectionClones.length, "MP20 분신 1개"));
    let n = projectionClones[0];
    ((o.x = n.x),
      (o.z = n.z),
      updateTrioObjects(0),
      check(1 === projectionClones.length && !o.projectionStacks, "다른 나오야 분신 관통"),
      (a.hp = 9900),
      (a.x = n.x),
      (a.z = n.z),
      updateTrioObjects(0),
      settle(),
      check(
        0 === projectionClones.length &&
          6 === speedOf(a) &&
          50 === collisionDamage(a) &&
          9917 === a.hp,
        "소유자 수집 HP17·속도6·피해10 증가",
      ),
      projectionClones.push({ owner: a, x: a.x, z: a.z, mesh: null }),
      updateTrioObjects(0),
      settle(),
      check(
        9934 === a.hp &&
          2 === a.projectionStacks &&
          12 === speedOf(a) &&
          60 === collisionDamage(a) &&
          60 === collisionDamagePreview(a),
        "분신 회복·속도6·피해10 누적 및 HUD 일치",
      ),
      (a.hp = 9990),
      projectionClones.push({ owner: a, x: a.x, z: a.z, mesh: null }),
      updateTrioObjects(0),
      settle(),
      check(1e4 === a.hp, "분신 회복 최대HP 제한"),
      updateTrioObjects(0),
      settle(),
      check(3 === a.projectionStacks, "소비된 분신 재획득 없음"),
      (a.projectionStacks = 4),
      (a.buff = { until: 100, speed: 30, reduce: 0.2 }),
      (a.busy = 0),
      (a.sp = 120),
      check(
        castSkill(a, !0) && 0 === a.projectionStacks && 30 === a.buff.speed && !castSkill(a, !1),
        "연격 누적만 초기화·일반 잠금",
      ),
      advance(2.4));
    const s = skillEventLog.filter((e) => "PROJECTION_BARRAGE" === e.type && "dash" === e.phase);
    (check(8 === s.length && s.every((e, a) => eq(e.time, 0.3 * a)), "연격 8회·0.3초 시작 간격"),
      check(
        s.slice(2).every((e) => {
          const a = unit(-e.x, -e.z);
          return eq(a.x, e.dx) && eq(a.z, e.dz);
        }),
        "연격 세 번째부터 현재 위치에서 중앙 조준",
      ),
      check(!a.dash && !a.projectionSequence && a.busy <= t, "마지막 실제 이동 후 잠금 해제"),
      ([a, o] = setup()),
      (a.x = -5),
      (o.x = 0),
      useProjectionBarrage(a),
      advance(1 / 30),
      check(9920 === o.hp && 9985 === a.hp, "돌진 피해80·일반 충돌50의 30% 수신"));
    const i = a.hp;
    (hurt(o, a, 100, "skill"),
      settle(),
      check(a.hp === i - 100, "돌진 중 기술 피해는 감소하지 않음"),
      ([a, o] = setup(["naoya", "naoya"])),
      (a.x = -3),
      (o.x = 3),
      useProjectionBarrage(a),
      useProjectionBarrage(o),
      advance(1 / 30),
      check(9976 === a.hp && 9976 === o.hp, "동시 나오야 연격 피해80·70% 감소·중복 없음"),
      ([a, o] = setup()),
      (a.x = 0),
      (a.z = 0),
      useProjectionBarrage(a),
      advance(0.2666666667),
      check(!a.dash && Math.abs(a.x) <= W / 2 - R + 1e-8, "원점 방향·벽 반사 후 거리40 완료"),
      ([a, o] = setup(["gojo", "tanjiro"])),
      (a.x = 0),
      (o.x = 5),
      (o.z = 0),
      useCursedBlue(a),
      updateTrioObjects(0),
      settle(),
      check(9940 === o.hp && 1 === blueOrbs.length, "창 피해60·구체 유지"),
      updateTrioObjects(0),
      settle(),
      check(9940 === o.hp, "창 겹침 중복 방지"),
      useCursedBlue(a),
      check(1 === blueOrbs.length, "창 소유자별 교체"),
      (a.x = -3),
      (a.z = 2),
      updateTrioObjects(STEP),
      check(
        eq(Math.hypot(blueOrbs[0].x - a.x, blueOrbs[0].z - a.z), 5) &&
          eq(blueOrbs[0].angle, 14 * STEP),
        "창 공전 반경5·접선속도70·소유자 추종",
      ),
      advance(4.51),
      check(!blueOrbs.length, "창 4.5초 종료"),
      ([a, o] = setup(["gojo", "tanjiro"])),
      (a.mp = 70),
      check(castSkill(a, !1), "창 일반 발동"),
      ([a, o] = setup(["gojo", "tanjiro"])),
      (a.busy = t),
      (a.mp = 69.99),
      (a.sp = 100),
      check(
        !castHollowPurple(a) && 69.99 === a.mp && 100 === a.sp,
        "레어 MP70 미달 차단·자원 보존",
      ),
      (a.mp = 70),
      (a.sp = 69),
      check(!castHollowPurple(a), "레어 SP70 미달 차단"),
      (a.mp = 70),
      (a.sp = 80),
      check(
        castSkill(a, !1) && 0 === a.mp && 0 === a.sp && 1 === hollowOrbs.length,
        "레어 우선·MP SP 전부 소모",
      ),
      check(
        eq(Math.abs(a.x), W / 2 - R) &&
          eq(hollowOrbs[0].r, 3 * R) &&
          eq(Math.abs(hollowOrbs[0].x) + hollowOrbs[0].r, W / 2),
        "무라사키 반지름3r·벽 안쪽 배치",
      ));
    let r = hollowOrbs[0];
    ((o.x = r.x + 3.5 * R), (o.z = r.z), (o.dx = 0.3), (o.dz = 0.4));
    const l = o.dx,
      c = o.dz;
    (updateTrioObjects(0),
      settle(),
      check(
        9750 === o.hp && o.dx === l && o.dz === c,
        "확대된 무라사키 판정·피해250·물리 변경 없음",
      ),
      updateTrioObjects(0),
      settle(),
      check(9750 === o.hp, "무라사키 대상별 1회"),
      advance(4),
      check(!hollowOrbs.length, "무라사키 반대 꼭짓점 도착 제거"));
    for (const e of [70, 100])
      (([a, o] = setup(["gojo", "tanjiro"])),
        (a.mp = 70),
        (a.sp = e),
        check(
          castSkill(a, !1) && 0 === a.mp && 0 === a.sp && 1 === hollowOrbs.length,
          "레어 SP 경계 포함 " + e,
        ));
    for (const e of [100.001, 101, 150])
      (([a, o] = setup(["gojo", "tanjiro"])),
        (a.mp = 70),
        (a.sp = e),
        check(!castHollowPurple(a) && 70 === a.mp && a.sp === e, "SP100 초과 레어 차단 " + e),
        check(
          castSkill(a, !1) && 1 === blueOrbs.length && !hollowOrbs.length && a.sp === e,
          "SP100 초과 창 일반 발동 " + e,
        ));
    for (const e of [80, 100, 101, 150])
      (([a, o] = setup(["gojo", "tanjiro"])),
        (a.mp = 70),
        (a.sp = e),
        (manual = !1),
        updateAutomaticCasts(!0),
        (manual = !0),
        check(
          e <= 100
            ? 1 === hollowOrbs.length
            : 150 === e
              ? events.some((e) => e.a === a)
              : 1 === blueOrbs.length,
          "고죠 자동 시전 조건 " + e,
        ));
    (([a, o] = setup(["gojo", "tanjiro"])),
      (a.sp = 149),
      spGain(a, 8),
      check(150 === a.sp, "고죠 SP 최대150 충전"),
      check(castSkill(a, !0), "혁 SP150 발동"),
      advance(0.99),
      check(1e4 === o.hp && 0 === speedOf(a), "혁 1초 준비 정지"),
      advance(0.02),
      check(9850 === o.hp, "혁 발사 피해150"),
      advance(0.8),
      check(9850 === o.hp, "혁 한 시전당 1회"),
      advance(0.2),
      check(!attackZones.length, "혁 1초 유지 종료"),
      ([a, o] = setup(["law", "tanjiro"])),
      (a.mp = 80));
    const h = a.x,
      d = o.x;
    (check(castSkill(a, !1), "샴블즈 발동"),
      settle(),
      check(a.x === d && o.x === h && 9920 === o.hp, "샴블즈 좌표 교환·피해80 1회"),
      ([a, o] = setup(["law", "tanjiro"])),
      (a.sp = a.d.maxSp),
      check(castSkill(a, !0), "룸 발동"));
    let u = lawRooms[0];
    (spGain(o, 8),
      check(8 === o.sp, "룸 안 일반 SP 획득은 유지"),
      (o.x = u.x + 6 - R + 0.1),
      (o.dx = 1),
      enforceRooms(o),
      settle(),
      check(9990 === o.hp && -1 === o.dx && eq(o.x, u.x + 6 - R), "룸 벽 반사·피해10·반지름 보정"),
      enforceRooms(o),
      settle(),
      check(9990 === o.hp, "룸 벽 지속 접촉 중복 없음"),
      (u.x = W / 2 - 6),
      (o.x = W / 2 - R + 0.2),
      (o.dx = 1),
      checkWallBounce(o),
      settle(),
      check(9980 === o.hp && -1 === o.dx, "룸·아레나 공유 벽 피해10"),
      (a.hp = 9900),
      (a.x = -14),
      (a.z = -14),
      (o.x = u.x),
      (o.z = u.z),
      useShambles(a),
      settle(),
      check(
        roomContains(u, a) && !roomContains(u, o) && u.target === a,
        "샴블즈 소유자 진입·상대 탈출",
      ),
      (a.x = u.x),
      (a.z = u.z),
      enforceRooms(a),
      settle(),
      check(roomContains(u, a) && 9900 === a.hp, "샴블즈로 진입한 소유자는 내부 유지"),
      (o.x = u.x - 6 - R - 0.2),
      (o.z = u.z),
      (o.dx = 1),
      (o.dz = 0),
      (o.d = { ...o.d, speed: 35 }),
      advance(0.1),
      check(o.x <= u.x - 6 - R + 1e-6 && o.dx < 0, "외부 캐릭터 룸 진입 차단·반사"),
      advance(6),
      check(!lawRooms.length && 1 === roomSpFactor(o), "룸 6초 종료"),
      ([a, o] = setup(["law", "tanjiro"])),
      useRoom(a),
      (a.hp = 0),
      settle(),
      check(!lawRooms.length, "시전자 사망 룸 즉시 제거"),
      ([a, o] = setup(["law", "naoya"])),
      useRoom(a),
      (u = lawRooms[0]),
      (a.x = -14),
      (a.z = 0),
      useProjectionBarrage(o),
      advance(0.4),
      check(roomContains(u, o), "나오야 연격도 룸 대상 구속 유지"),
      ([a, o] = setup(["naoya", "law", "tanjiro"])));
    const m = actors[1],
      f = actors[2],
      E = Math.random;
    Math.random = () => 0.99;
    try {
      useRoom(m);
    } finally {
      Math.random = E;
    }
    ((u = lawRooms[0]),
      (a.x = u.x - 6 - R - 0.5),
      (a.z = u.z),
      useProjectionBarrage(a),
      advance(0.3),
      check(
        !roomContains(u, a) && Math.abs(a.x - u.x) >= 6 + R - 1e-6,
        "나오야 돌진도 다른 대상 룸 진입 금지",
      ),
      ([a, o] = setup(["law", "law", "tanjiro"])),
      (Math.random = () => 0.99));
    try {
      (useRoom(a), useRoom(o));
    } finally {
      Math.random = E;
    }
    (check(1 === lawRooms.length && lawRooms[0].owner === o, "겹치는 전용 룸은 최신 시전 우선"),
      ([a, o] = setup(["naoya", "tanjiro"])),
      useProjectionSorcery(a),
      useProjectionBarrage(a),
      resetState([makeActor(0, 0), makeActor(1, 1)]),
      check(
        !(
          projectionClones.length ||
          blueOrbs.length ||
          hollowOrbs.length ||
          lawRooms.length ||
          events.length
        ),
        "재시작 신규 효과·예약 정리",
      ));
    for (const e of TRIO_IDS)
      (([a, o] = setup(["yuta", e])),
        (a.mp = a.d.maxMp),
        check(castSkill(a, !1), "유타 모방 " + e),
        advance(7),
        check(!!a.copiedType, "모방 실행 " + e));
    (setup(["naoya", "gojo", "law", "gojo"]), (manual = !1));
    for (const e of actors)
      ((e.d = { ...e.d, speed: CHARACTER_DATABASE.find((a) => a.id === e.d.id).speed }),
        (e.hp = e.maxHp = 1e5));
    for (let e = 0; e < 7200; e++) {
      if (e % 120 == 0) for (const e of actors) spGain(e, 15);
      if (
        (step(STEP, !0),
        lawRooms.some(
          (e) =>
            !roomContains(e, e.target) ||
            actors.some(
              (a) =>
                a.alive &&
                a !== e.target &&
                Math.abs(a.x - e.x) < 6 + R - 1e-6 &&
                Math.abs(a.z - e.z) < 6 + R - 1e-6,
            ),
        ))
      )
        throw Error("자동전투 룸 내부·외부 경계 위반");
    }
    return (
      check(
        actors.every(
          (e) =>
            Number.isFinite(e.hp) &&
            Number.isFinite(e.x) &&
            Math.abs(e.x) <= W / 2 - R + 0.01 &&
            Math.abs(e.z) <= H / 2 - R + 0.01 &&
            e.mp <= e.d.maxMp &&
            e.sp <= e.d.maxSp,
        ),
        "신규 4인 60초 자동전투 경계·자원",
      ),
      clearTrio(),
      e
    );
  });
}

function runEmperorTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push("PASS · " + o);
      },
      eq = (e, a) => Math.abs(e - a) < 1e-6,
      setup = (e = ["emperor_luffy", "tanjiro"]) => {
        (resetState(
          e.map((e, a) =>
            makeActor(
              CHARACTER_DATABASE.findIndex((a) => a.id === e),
              a,
            ),
          ),
        ),
          (manual = !0),
          (mode = 2),
          (stormUntil = 0),
          (nextStorm = nextPotion = 1 / 0));
        for (const [e, a] of actors.entries())
          ((a.x = 20 * e - 10), (a.z = 0), (a.dx = 1), (a.dz = 0));
        return actors;
      },
      advance = (e) => {
        for (let a = 0; a < Math.round(e / STEP); a++) step(STEP, !1);
      },
      a = CHARACTER_DATABASE.find((e) => "emperor_luffy" === e.id);
    check(
      "1200/40/45/110/100" === [a.maxHp, a.speed, a.baseDamage, a.maxMp, a.maxSp].join("/"),
      "사황 루피 등록·능력치",
    );
    let [o, n] = setup();
    ((o.mp = 110),
      (n.d = { ...n.d, speed: 0 }),
      (n.hp = 1e3),
      check(castSkill(o, !1) && 0 === o.mp, "레드 로크 MP110 소모"),
      advance(0.15),
      check(900 === n.hp && 0 === shots.length, "레드 로크 길이30 주먹1회·피해100"),
      (t = 0.6),
      runDueEvents(),
      settle(),
      check(900 === n.hp, "레드 로크 한 시전 중복 타격 없음"),
      ([o, n] = setup(["emperor_luffy", "tanjiro", "tanjiro"])));
    const s = actors[2];
    ((o.x = -14),
      (o.z = 0),
      (n.x = 0),
      (n.z = 4.1),
      (s.x = 0),
      (s.z = 4.3),
      (n.hp = s.hp = 1e3),
      useRedRoc(o, n, { x: 14, z: 0 }),
      (t = 0.15),
      runDueEvents(),
      settle(),
      check(900 === n.hp && 1e3 === s.hp, "일반 루피 스페셜과 같은 폭6 판정·경계 밖 무피해"),
      ([o, n] = setup()),
      (o.hp = 601),
      (o.sp = 100),
      check(castSkill(o, !0) && !o.nika, "HP601은 바운드맨"),
      check(
        60 === collisionDamage(o) && 0.2 === reduction(o) && 6 === o.buff.until,
        "바운드맨 충돌+15·피해10%감소·6초",
      ),
      check(0 === speedOf(o), "바운드맨 준비 정지"));
    const i = o.x;
    (advance(0.49),
      check(o.x === i && !o.dash, "0.5초 이전 돌진 없음"),
      advance(0.01),
      check(o.dash?.boundman && 90 === o.dash.speed, "0.5초 후 첫 돌진"));
    let r = 20 - o.dash.remaining;
    for (let e = 0; e < 240; e++) {
      const e = o.dash?.remaining,
        a = o.dash;
      (step(STEP, !1), a && (r += e - (a.remaining || 0)));
    }
    const l = void 0;
    (check(
      5 === skillEventLog.filter((e) => "BOUND_MAN" === e.type && "dash" === e.phase).length &&
        !o.dash &&
        o.busy <= t,
      "바운드맨 연속5회 완료·잠금 해제",
    ),
      check(eq(r, 100), "돌진5회 실제 총거리100"),
      check(60 === speedOf(o) && 60 === collisionDamage(o), "돌진 후 남은6초 강화 유지"),
      advance(4),
      check(
        !o.nika && 40 === speedOf(o) && 45 === collisionDamage(o) && 0 === reduction(o),
        "6초 후 바운드맨만 종료",
      ),
      ([o, n] = setup()),
      (o.sp = 100),
      castSkill(o, !0),
      hurt(n, o, 100),
      settle(),
      check(1120 === o.hp && 0 === o.sp, "바운드맨 수신 피해100에서80으로 감소"),
      ([o, n] = setup(["emperor_luffy", "emperor_luffy"])),
      (o.hp = 600),
      (o.sp = 100),
      castSkill(o, !0),
      check(
        o.nika && !n.nika && 40 === speedOf(n) && 45 === collisionDamage(n),
        "같은 캐릭터의 니카·능력치 상태 분리",
      ),
      ([o, n] = setup()),
      (o.hp = 600),
      (o.sp = 100),
      (o.mp = 110),
      check(castSkill(o, !0) && o.nika && 0 === o.sp && 110 === o.mp, "HP600은 니카·기존MP 보존"),
      check(
        0 === speedOf(o) && 50 === collisionDamage(o) && 0.1 === reduction(o),
        "니카 준비 정지·충돌50·피해10%감소",
      ),
      settle(),
      check(900 === o.hp, "니카 발동 HP300 회복"));
    const c = o.x,
      h = o.z;
    ((n.rootUntil = 100),
      (n.x = 14),
      (n.z = 14),
      advance(0.49),
      check(o.x === c && o.z === h && !castSkill(o, !1), "니카 0.5초 이전 이동·시전 정지"),
      advance(0.01),
      check(65 === speedOf(o), "니카 0.5초 후 속도65"));
    const d = o.hp;
    (hurt(n, o, 100),
      settle(),
      hurt(n, o, 100, "collision"),
      settle(),
      check(o.hp === d - 180, "니카 기술·충돌 피해 모두10%감소"),
      heal(o, 500),
      settle(),
      (o.dx = o.dz = 0),
      advance(10),
      check(
        o.nika && o.hp > 400 && 65 === speedOf(o) && 0.1 === reduction(o),
        "HP회복·시간 경과 후에도 영구 니카·감소 유지",
      ),
      (o.busy = t),
      (o.mp = 110),
      (o.sp = 90),
      check(
        castSkill(o, !1) && 0 === o.mp && 90 === o.sp && "NIKA_LIGHTNING" === shots[0]?.emperorType,
        "니카 MP 충전은 번개·MP만 소모",
      ),
      check(40 === shots[0].remaining && 100 === shots[0].damage, "니카 번개 거리40·피해100"),
      (shots = []),
      (o.busy = t),
      (o.sp = 100),
      (o.mp = 75),
      check(
        castSkill(o, !0) && 0 === o.sp && 75 === o.mp && !shots.length && nikaGigantActive(o),
        "니카 SP 충전은 기간트·SP만 소모",
      ),
      (shots = []),
      (o.busy = t),
      (o.mp = 109),
      (o.sp = 99),
      check(!castSkill(o, !1) && !castSkill(o, !0), "니카 게이지 미달 시전 차단"),
      (o.mp = 110),
      (o.sp = 100),
      (manual = !1),
      updateAutomaticCasts(!0),
      check(
        0 === o.sp && 110 === o.mp && !shots.length && nikaGigantActive(o),
        "니카 동시 충전 SP우선·기간트 시전",
      ),
      advance(0.36),
      updateAutomaticCasts(!0),
      check(
        o.mp < 5 &&
          skillEventLog.filter((e) => "NIKA_LIGHTNING" === e.type && "cast" === e.phase).length >=
            2,
        "다음 시전에 남은MP 사용",
      ),
      ([o, n] = setup()),
      (o.nika = !0),
      (o.mp = 110),
      castSkill(o, !1));
    const u = shots[0];
    ((n.x = u.x + 1),
      (n.z = u.z),
      (n.hp = 1e3),
      advanceProjectiles(STEP),
      settle(),
      check(900 === n.hp && !shots.length, "니카 번개 실제 피해100·첫 적중 제거"),
      ([o, n] = setup()),
      (o.hp = 399),
      (o.sp = 100),
      castSkill(o, !0),
      (o.hp = 0),
      settle(),
      check(
        !(o.alive || o.nika || events.some((e) => e.a === o) || shots.some((e) => e.a === o)),
        "니카 사망 공격·모드 정리",
      ),
      ([o, n] = setup()),
      (o.hp = 1050),
      useGearFifth(o),
      settle(),
      check(1200 === o.hp, "니카 회복 최대HP 제한"),
      ([o, n] = setup()),
      (o.sp = 100),
      castSkill(o, !0),
      resetState([makeActor(0, 0), makeActor(1, 1)]),
      check(
        !events.length && actors.every((e) => !e.nika && !e.dash),
        "재시작 바운드맨 예약·모드 정리",
      ),
      ([o, n] = setup(["yuta", "emperor_luffy"])),
      (o.mp = 100),
      check(castSkill(o, !1) && "RED_ROC" === o.copiedType, "유타 레드 로크 모방"),
      advance(2),
      check(!o.dash && o.busy <= t, "모방 종료 잠금 해제"));
    for (const e of [
      ["emperor_luffy", "emperor_luffy", "law", "naoya"],
      ["emperor_luffy", "emperor_luffy", "gojo", "akaza"],
    ]) {
      (setup(e), (manual = !1));
      for (const e of actors)
        ((e.hp = e.maxHp = 1e5),
          (e.x = 9 * (e.slot % 2 ? 1 : -1)),
          (e.z = 9 * (e.slot < 2 ? 1 : -1)),
          "emperor_luffy" === e.d.id && 1 === e.slot && (e.nika = !0));
      for (let e = 0; e < 7200; e++) {
        if (e % 120 == 0) for (const e of actors) spGain(e, 15);
        step(STEP, !0);
      }
      check(
        actors.every(
          (e) =>
            Number.isFinite(e.hp) &&
            Number.isFinite(e.x) &&
            Math.abs(e.x) <= W / 2 - R + 1e-5 &&
            Math.abs(e.z) <= H / 2 - R + 1e-5 &&
            e.mp <= e.d.maxMp &&
            e.sp <= e.d.maxSp,
        ),
        "사황 루피 4인60초 자동전투 " + e.join("/"),
      );
    }
    return (clearJjk(), e);
  });
}

function runMegumiSummonTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push("PASS · " + o);
      };
    function setup() {
      (resetState([makeActor(11, 0), makeActor(0, 1), makeActor(1, 2)]),
        (manual = !0),
        (stormUntil = 0),
        (nextStorm = nextPotion = 1 / 0));
      for (const e of actors)
        ((e.hp = e.maxHp = 1e4), (e.x = 7 * e.slot - 7), (e.z = 0), (e.d = { ...e.d, speed: 0 }));
      return actors;
    }
    const a = Math.random;
    try {
      for (const [e, a, o, n] of [
        [0, "dog", 2, "DIVINE_DOG"],
        [0.4, "nue", 1, "NUE"],
        [0.99, "rabbit", 7, "RABBIT_ESCAPE"],
      ]) {
        const [s] = setup();
        ((Math.random = () => e),
          (s.mp = s.d.maxMp),
          check(castSkill(s, !1) && 0 === s.mp, "랜덤 소환 MP 1회 차감 " + a),
          check(
            summons.length === o &&
              summons.every((e) => e.kind === a && e.owner === s && 6 === e.until),
            "랜덤 소환 종류·수·소유자·수명 " + a,
          ),
          check(
            skillEventLog.some((e) => e.type === n && "cast" === e.phase),
            "종류별 배너·음성 이벤트 " + a,
          ));
      }
    } finally {
      Math.random = a;
    }
    for (const [e, a, o] of [
      ["nue", 30, 1],
      ["rabbit", 12, 7],
    ]) {
      const [n, s, i] = setup();
      spawnSummon(n, e);
      const r = summons[0];
      for (const e of summons) ((e.x = -12), (e.z = -8), (e.d.speed = 0));
      (check(summons.length === o && r.r === ("rabbit" === e ? R / 4 : R), "소환 충돌 반지름 " + e),
        (r.x = s.x),
        (r.z = s.z),
        (r.d.speed = 0),
        updateSummons(0),
        settle(),
        check(s.hp === 1e4 - a && 1e4 === n.hp && 1e4 === i.hp, "상대만 충돌 피해 " + e),
        updateSummons(0),
        settle(),
        check(s.hp === 1e4 - a, "붙어있는 동안 중복 충돌 없음 " + e),
        (r.x = 3),
        (r.z = 0),
        (r.dx = 1),
        (r.dz = 0),
        (stormUntil = 2),
        (stormX = 0),
        (stormZ = 9),
        updateSummons(STEP),
        check(0 !== r.dz, "폭풍 회전 " + e),
        (r.x = W),
        (r.z = 0),
        (r.dx = 1),
        (r.dz = 0),
        summonWall(r),
        check(r.x === W / 2 - r.r && -1 === r.dx, "벽 반사 " + e),
        (t = 6),
        updateSummons(0),
        check(!summons.length, "6초 종료 " + e));
    }
    let [o, n, s] = setup();
    spawnSummon(o, "nue");
    let i = summons[0];
    ((i.x = -6),
      (i.z = -6),
      (i.d.speed = 0),
      (t = 1.49),
      updateSummons(0),
      settle(),
      check(1e4 === n.hp, "누에 번개 첫 1.5초 대기"));
    for (const e of [1.5, 3, 4.5, 6]) ((t = e), updateSummons(0), settle());
    return (
      check(
        9900 === n.hp && 1e4 === s.hp && 1e4 === o.hp,
        "누에 번개 1.5초 간격 4회·각25·최근접 상대",
      ),
      check(
        !summons.length && 4 === skillEventLog.filter((e) => "lightning" === e.phase).length,
        "6초 마지막 번개 후 제거",
      ),
      ([o, n] = setup()),
      spawnSummon(o, "nue"),
      (o.alive = !1),
      (t = 2),
      updateSummons(0),
      settle(),
      check(!summons.length && 1e4 === n.hp, "소유자 사망 시 공격·소환 제거"),
      ([o, n] = setup()),
      spawnSummon(o, "rabbit"),
      resetState([makeActor(0, 0), makeActor(1, 1)]),
      check(!summons.length, "재시작 소환 정리"),
      e
    );
  });
}

function runHealthSkillTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push("PASS · " + o);
      };
    function setup(e = "tanjiro", a = ["luffy"]) {
      (resetState(
        [e, ...a].map((e, a) =>
          makeActor(
            CHARACTER_DATABASE.findIndex((a) => a.id === e),
            a,
          ),
        ),
      ),
        (manual = !0),
        (stormUntil = 0),
        (nextStorm = nextPotion = 1 / 0));
      for (const e of actors)
        ((e.d = { ...e.d, speed: 0 }), (e.x = 9 * e.slot - 12), (e.z = 0), (e.dx = 1), (e.dz = 0));
      for (const e of actors.slice(1)) e.hp = e.maxHp = 1e4;
      return actors;
    }
    const a = [
      ["tanjiro", !1, "WATER_SLASH", "BURNING_BONES"],
      ["zenitsu", !1, "THUNDERCLAP_FLASH", "THUNDER_GOD"],
      ["naruto", !1, "RASENGAN_AURA", "SAGE_RASENSHURIKEN"],
      ["sasuke", !1, "CHIDORI_AURA", "SUSANOO"],
    ];
    for (const [e, o, n, s] of a) {
      for (const a of [0.500001, 0.5, 0.499999]) {
        const [i] = setup(e);
        ((i.hp = i.maxHp * a),
          check(
            healthSkillType(i, o, o ? i.d.specialType : i.d.skillType) === (a > 0.5 ? n : s),
            e + " HP50 경계 " + a,
          ),
          (i.mp = i.d.maxMp),
          (i.sp = i.d.maxSp),
          check(
            castSkill(i, o) &&
              0 === i[o ? "sp" : "mp"] &&
              skillEventLog.some((e) => e.type === (a > 0.5 ? n : s) && "cast" === e.phase),
            e + " 실제 시전·게이지·이벤트 " + a,
          ));
      }
      const [a] = setup(e);
      ((a.maxHp = 2400),
        (a.hp = 1200),
        check(
          healthSkillType(a, o, o ? a.d.specialType : a.d.skillType) === s,
          e + " 스테이지 최대HP 기준",
        ));
    }
    for (const e of [1, 0.5, 0.25]) {
      const [a] = setup("zenitsu");
      ((a.hp = a.maxHp * e),
        (a.mp = a.d.maxMp),
        (a.sp = a.d.maxSp),
        check(
          castSkill(a, !0) &&
            0 === a.sp &&
            a.mp === a.d.maxMp &&
            skillEventLog.some((e) => "THUNDERCLAP_SIXFOLD" === e.type && "cast" === e.phase),
          "젠이츠 체력과 무관한 SP육연 " + e,
        ));
    }
    let [o, n, s] = setup("tanjiro", ["luffy", "luffy"]);
    ((o.hp = o.maxHp / 2),
      (o.mp = o.d.maxMp),
      (o.x = -12),
      (n.x = -4),
      (s.x = 5),
      castSkill(o, !1),
      check(0 === speedOf(o) && !o.dash, "작골염양 0.5초 준비 정지"),
      (t = 0.49),
      runDueEvents(),
      check(!o.dash && -12 === o.x, "작골염양 준비 종료 전 이동 없음"),
      (t = 0.5),
      runDueEvents());
    const i = o.dash;
    (check(
      40 === i.remaining && 120 === i.speed && 160 === i.damage,
      "작골염양 거리40·속도120·피해160",
    ),
      advanceActors(STEP),
      settle(),
      check(9840 === n.hp, "작골염양 전방 검기160"));
    for (let e = 0; e < 30; e++) ((t += STEP), advanceActors(STEP), settle());
    (check(9840 === n.hp && 9840 === s.hp, "작골염양 검기·몸 충돌 중복 방지·복수 대상"),
      check(!o.dash && Math.abs(o.x) <= W / 2 - actorRadius(o) + 1e-8, "돌진 벽 종료·잠금 해제"));
    const r = { x: 0, z: 0 },
      l = { x: 1, z: 0 };
    ((n.x = 8 * Math.cos((Math.PI / 180) * 59)),
      (n.z = 8 * Math.sin((Math.PI / 180) * 59)),
      check(oraHits(r, n, l, 12, 60), "120도 부채꼴 내부"),
      (n.x = 8 * Math.cos((Math.PI / 180) * 80)),
      (n.z = 8 * Math.sin((Math.PI / 180) * 80)),
      check(!oraHits(r, n, l, 12, 60), "120도 부채꼴 외부"),
      (n.x = 14),
      (n.z = 0),
      check(!oraHits(r, n, l, 12, 60), "검기 거리12 바깥"),
      ([o, n, s] = setup("zenitsu", ["luffy", "luffy"])),
      (o.hp = o.maxHp / 2),
      (o.mp = o.d.maxMp),
      (n.x = -4),
      (s.x = 5),
      castSkill(o, !1),
      check(0 === speedOf(o) && !o.dash, "화뢰신 0.5초 준비 정지"),
      (t = 0.5),
      runDueEvents());
    const c = o.dash;
    check(
      35 === c.remaining && 120 === c.speed && 175 === c.damage && !c.stopOnHit,
      "화뢰신 거리35·관통175",
    );
    for (let e = 0; e < 26; e++) ((t += STEP), advanceActors(STEP), settle());
    (check(9825 === n.hp && 9825 === s.hp && o.x > s.x, "화뢰신 복수 상대 관통·각175 한 번"),
      ([o, n, s] = setup("zenitsu", ["luffy", "luffy"])),
      (o.hp = o.maxHp / 2),
      (o.mp = o.d.maxMp),
      (n.x = -4),
      (s.x = 5),
      castSkill(o, !1),
      (t = 0.5),
      runDueEvents(),
      check(Math.abs(o.dash.width - 3 * R) < 1e-8, "화뢰신 피격 폭1.5배·거리와 피해 유지"),
      (n.z = 2.9),
      (s.z = 3.1),
      (o.dash.thunderTarget = {alive:true,x:100,z:0}));
    for (let e = 0; e < 26; e++) ((t += STEP), advanceActors(STEP), settle());
    check(9825 === n.hp && 1e4 === s.hp, "직진 화뢰신 범위 내부 적중·경계 외부 제외");
    for (const [e, a] of [
      ["naruto", "RASENGAN_AURA"],
      ["sasuke", "CHIDORI_AURA"],
    ]) {
      (([o, n] = setup(e)),
        (o.mp = o.d.maxMp),
        castSkill(o, !1),
        check(o.contactAura === a && !o.buff && !shots.length, e + " 고체력 오라·기존 공격 없음"));
      const s = o.hp;
      ((o.x = W),
        checkWallBounce(o),
        check(o.contactAura === a, e + " 벽에서 오라 유지"),
        (o.x = 0),
        (n.x = 2),
        (t = 0.3),
        (o.busy = t));
      const i = n.hp;
      (resolveBallCollision(o, n),
        settle(),
        check(
          n.hp === i - o.d.baseDamage - ("naruto" === e ? 80 : 60) && null === o.contactAura,
          e + " 오라 추가피해·1회 소모",
        ));
      const r = skillEventLog.filter((e) => e.type === a && "impact" === e.phase).length;
      (resolveBallCollision(o, n),
        settle(),
        check(
          n.hp === i - o.d.baseDamage - ("naruto" === e ? 80 : 60) && 1 === r,
          e + " 붙어있는 동안 중복 소비 없음",
        ),
        (n.x = 8),
        resolveBallCollision(o, n),
        (t += 0.3),
        (n.x = o.x + 2),
        resolveBallCollision(o, n),
        settle(),
        check(
          n.hp === i - 2 * o.d.baseDamage - ("naruto" === e ? 80 : 60),
          e + " 다음 충돌 기본피해 복귀",
        ),
        (o.mp = o.d.maxMp),
        (o.busy = t),
        castSkill(o, !1),
        (o.mp = o.d.maxMp),
        (o.busy = t),
        castSkill(o, !1),
        check(o.contactAura === a, e + " 재시전 중첩 없이 갱신"),
        check(
          collisionDamage(o) === o.d.baseDamage && o.contactAura === a,
          e + " 미리보기 조회 시 오라 미소모",
        ),
        (o.hp = 0),
        settle(),
        check(!o.alive && !o.contactAura, e + " 사망 시 오라 정리"));
    }
    return (
      ([o, n] = setup("naruto")),
      (o.hp = o.maxHp / 2),
      (o.mp = o.d.maxMp),
      castSkill(o, !1),
      check(1 === shots.length && 6 === o.buff.until, "저체력 나선수리검 유지"),
      ([o, n] = setup("sasuke")),
      (o.hp = o.maxHp / 2),
      (o.mp = o.d.maxMp),
      castSkill(o, !1),
      check(0.5 === o.buff.reduce && 3 === events.length, "저체력 스사노오 유지"),
      ([o, n] = setup("yuta", ["naruto"])),
      (o.mp = o.d.maxMp),
      check(
        castSkill(o, !1) && "RASENGAN_AURA" === o.copiedType && "RASENGAN_AURA" === o.contactAura,
        "유타 현재 일반 기술 모방",
      ),
      ([o, n] = setup("naruto")),
      useRasenganAura(o),
      clearJjk(),
      check(!o.contactAura, "전투 종료 오라 정리"),
      ([o, n] = setup("tanjiro")),
      (o.hp = o.maxHp / 2),
      (o.mp = o.d.maxMp),
      castSkill(o, !1),
      (o.hp = 0),
      settle(),
      (t = 0.5),
      runDueEvents(),
      check(!o.dash && !events.length, "준비 중 사망 시 돌진 취소"),
      ([o, n] = setup("sasuke")),
      (o.mp = o.d.maxMp - 1),
      check(!castSkill(o, !1) && !o.contactAura, "MP 미달 오라 시전 차단"),
      e
    );
  });
}

function runInosukeDodgeTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push(o);
      },
      setup = () => (
        resetState(
          ["tanjiro", "inosuke", "zenitsu"].map((e, a) =>
            makeActor(
              CHARACTER_DATABASE.findIndex((a) => a.id === e),
              a,
            ),
          ),
        ),
        actors
      ),
      a = Math.random;
    try {
      let [e, a, o] = setup();
      for (const o of ["skill", "special", "collision", "summon", "rikaBeam", "rare", "roomWall"]) {
        Math.random = () => 0.149999;
        const n = a.hp;
        (hurt(e, a, 100, o),
          settle(),
          check(a.hp === n, "Dodge " + o),
          (Math.random = () => 0.15),
          hurt(e, a, 100, o),
          settle(),
          check(a.hp === n - 100, "Non-dodge boundary " + o));
      }
      (([e, a, o] = setup()),
        (Math.random = () => 0),
        damageQueue.push({ a: e, b: a, n: 100, specialHit: !0 }),
        settle(),
        check(a.hp === a.maxHp, "Direct queued burn damage also dodged"),
        (e.hp = 100),
        hurt(e, a, 100, "skill", 0.5),
        settle(),
        check(100 === e.hp && a.hp === a.maxHp, "Dodge gives no attacker lifesteal"),
        hurt(e, o, 100, "skill"),
        settle(),
        check(o.hp === o.maxHp - 100, "Other characters do not inherit dodge"),
        hurt(a, a, 100, "skill"),
        settle(),
        check(a.hp === a.maxHp - 100, "Own damage is not an opponent attack"),
        ([e, a, o] = setup()));
      let n = 0;
      ((Math.random = () => (n++, 0)),
        hurt(e, a, 0),
        settle(),
        check(0 === n, "Zero damage does not roll dodge"),
        (Math.random = () => (0 === n++ ? 0 : 0.5)),
        hurt(e, a, 100),
        hurt(e, a, 100),
        settle(),
        check(a.hp === a.maxHp - 100 && 2 === n, "Each hit rolls independently"),
        ([e, a, o] = setup()));
      let s = 0;
      Math.random = () => ((s++ % 100) + 0.5) / 100;
      for (let o = 0; o < 100; o++) hurt(e, a, 1);
      (settle(),
        check(a.hp === a.maxHp - 85, "Exact15 percent threshold over100 deterministic rolls"),
        ([e, a, o] = setup()),
        (Math.random = () => 0),
        (a.hp = 1),
        hurt(e, a, 9999, "special"),
        settle(),
        check(a.alive && 1 === a.hp, "Dodge can prevent lethal damage"));
    } finally {
      Math.random = a;
    }
    return e;
  });
}

function runBalanceTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push("PASS · " + o);
      },
      setup = (e, a = ["luffy"]) => {
        (resetState(
          [e, ...a].map((e, a) =>
            makeActor(
              CHARACTER_DATABASE.findIndex((a) => a.id === e),
              a,
            ),
          ),
        ),
          (manual = !0),
          (stormUntil = 0),
          (nextStorm = nextPotion = 1 / 0));
        for (const e of actors)
          ((e.x = 8 * e.slot), (e.z = 0), (e.dx = 1), (e.dz = 0), (e.d = { ...e.d, speed: 0 }));
        for (const e of actors.slice(1)) ((e.hp = e.maxHp = 1e4), (e.rootUntil = 1 / 0));
        return actors;
      },
      advance = (e) => {
        for (let a = 0; a < Math.round(e / STEP); a++) step(STEP, !1);
      };
    for (const [e, a] of [
      ["inosuke", 52],
      ["zenitsu", 48],
      ["luffy", 53],
      ["zoro", 52],
    ])
      check(CHARACTER_DATABASE.find((a) => a.id === e).baseDamage === a, e + " 기본피해 " + a);
    (check(1300 === CHARACTER_DATABASE.find((e) => "jotaro" === e.id).maxHp, "죠타로 HP1300"),
      check(
        1200 === CHARACTER_DATABASE.find((e) => "emperor_luffy" === e.id).maxHp,
        "사황 루피 HP1200",
      ));
    let [a, o] = setup("inosuke");
    ((a.sp = a.d.maxSp), castSkill(a, !0));
    const n = a.x,
      s = a.z;
    (advance(0.49),
      check(a.x === n && a.z === s && !a.buff && 0 === speedOf(a), "이노스케 0.5초 준비 정지"),
      advance(0.01),
      check(
        110 === a.buff.damage &&
          a.buff.spinBlades &&
          Math.abs(a.buff.until - 6.5) < 1e-6 &&
          60 === speedOf(a),
        "이노스케 6초 충돌110·속도60",
      ),
      (a.dx = a.dz = 0),
      (o.x = a.x + 4.5),
      (o.z = a.z),
      advance(1.49),
      check(1e4 === o.hp, "이노스케 첫 주변 공격 전 무피해"),
      advance(0.01),
      check(9920 === o.hp, "이노스케 주변80 첫 타격"),
      advance(4.5),
      check(9680 === o.hp, "이노스케 6초간 주변80×4"),
      advance(STEP),
      check(!a.buff && 52 === collisionDamage(a), "이노스케 종료 후 기본피해52"),
      ([a, o] = setup("zoro", ["luffy", "luffy"])),
      (a.sp = a.d.maxSp),
      castSkill(a, !0),
      advance(0.49),
      check(!a.dash && 0 === a.x && 0 === speedOf(a), "조로 0.5초 준비 정지"),
      advance(0.01),
      check("ASURA_FAN" === a.dash?.healthType && 0.4 === reduction(a), "조로 돌진 40% 피해 감소"));
    const i = a.dash,
      r = actors[2];
    ((a.x = a.z = 0),
      (a.dx = 1),
      (a.dz = 0),
      (o.x = 5 * Math.cos((35 * Math.PI) / 180)),
      (o.z = 5 * Math.sin((35 * Math.PI) / 180)),
      (r.x = 6 * Math.cos((75 * Math.PI) / 180)),
      (r.z = 6 * Math.sin((75 * Math.PI) / 180)),
      healthDashFan(a, i, { x: a.x, z: a.z }),
      settle(),
      check(9820 === o.hp && 1e4 === r.hp, "조로 반경6·±40도 검기180·범위 외 제외"),
      healthDashFan(a, i, { x: a.x, z: a.z }),
      settle(),
      check(9820 === o.hp, "조로 검기·돌진 공유 적중 기록"),
      (damageQueue = []),
      endDash(a),
      check(
        !damageQueue.length && !a.dash && 0 === reduction(a),
        "조로 마무리 피해 삭제·보호 종료",
      ),
      ([a, o] = setup("jotaro")),
      check(
        23 === ORA_CONFIG.damage && 25 === ORA_CONFIG.timeStopDamage,
        "죠타로 MP 주먹당23·SP 주먹당25",
      ),
      (a.mp = a.d.maxMp),
      castSkill(a, !1),
      advance(2),
      check(9816 === o.hp, "죠타로 일반 주먹23×8"),
      ([a, o] = setup("jotaro")),
      (a.sp = a.d.maxSp),
      castSkill(a, !0),
      advance(3.5),
      check(9775 === o.hp && !timeStop, "죠타로 시간정지 주먹25×9"));
    for (const e of [0.500001, 0.5, 0.499999]) {
      (([a, o] = setup("emperor_luffy")), (a.hp = a.maxHp * e), (a.sp = a.d.maxSp));
      const n = a.hp;
      (castSkill(a, !0),
        settle(),
        check(!!a.nika == e <= 0.5, "니카 체력50% 경계 " + e),
        e <= 0.5 &&
          check(Math.abs(a.hp - Math.min(a.maxHp, n + 300)) < 1e-6, "니카 체력300 회복 " + e));
    }
    return (
      ([a, o] = setup("emperor_luffy")),
      (a.maxHp = 2400),
      (a.hp = 1200),
      (a.sp = a.d.maxSp),
      castSkill(a, !0),
      settle(),
      check(a.nika && 1500 === a.hp, "스테이지 최대HP50% 기준 니카"),
      heal(a, 5e3),
      settle(),
      check(a.nika && 2400 === a.hp, "니카 최대HP 제한·회복 후 모드 유지"),
      e
    );
  });
}

function runKiraSpecialTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push(o);
      },
      near = (e, a) => Math.abs(e - a) < 1e-7,
      setup = () => {
        (resetState(
          ["kira", "tanjiro", "gojo", "jotaro"].map((e, a) =>
            makeActor(
              CHARACTER_DATABASE.findIndex((a) => a.id === e),
              a,
            ),
          ),
        ),
          (manual = !0),
          (stormUntil = 0),
          (nextPotion = nextStorm = 1 / 0));
        for (const [e, a] of actors.entries())
          ((a.x = 2 * e - 3), (a.z = e), (a.dx = 1), (a.dz = 0));
        return actors;
      };
    let [a, o, n, s] = setup();
    ((a.x = 0),
      (o.x = 2),
      (o.z = 0),
      (n.x = 3),
      (s.x = 14),
      (n.z = s.z = 0),
      useSheerHeartAttack(a),
      updateKiraObjects(0),
      settle(),
      check(o.hp === o.maxHp - 150 && n.hp === n.maxHp - 150, "SHA150 per enemy"),
      check(a.hp === a.maxHp && s.hp === s.maxHp, "SHA excludes owner and out-of-range actors"),
      updateKiraObjects(0.1),
      settle(),
      check(o.hp === o.maxHp - 150, "SHA explosion cannot hit twice"),
      ([a, o, n, s] = setup()),
      (a.hp = 600),
      (a.sp = 120),
      (o.mp = 80),
      (n.mp = 70),
      (n.sp = 90));
    const i = actors.map((e) => ({ x: e.x, z: e.z }));
    (check(castSkill(a, !0), "Bites starts"),
      check(
        actors.every((e, a) => e.x === i[a].x && e.z === i[a].z),
        "No instantaneous teleport",
      ));
    const r = bitesMovement.paths.map((e) => ({ ...e }));
    (check(4 === new Set(r.map((e) => e.toX + "," + e.toZ)).size, "Separate destination corners"),
      (a.mp = 90),
      (n.mp = 70),
      (n.sp = 90),
      check(
        !(castSkill(a, !1) || castSkill(n, !1) || castSkill(n, !0) || castHollowPurple(n)),
        "Blocks normal, special and Gojo rare casts during transition",
      ));
    const l = actors.map((e) => e.hp),
      c = actors.map((e) => e.mp),
      h = t;
    let d = !1;
    (schedule(a, 0.1, () => {
      d = !0;
    }),
      useFirstBomb(a),
      kiraContact(a, o));
    const u = kiraBombs[0];
    useSheerHeartAttack(a);
    const m = sheerBombs[0],
      f = m.x;
    for (let e = 0; e < 180; e++) step(STEP, !0);
    (check(!!bitesMovement && near(bitesMovement.elapsed, 1.5), "Transition lasts beyond1.5sec"),
      check(
        actors.every(
          (e, a) => near(e.x, (i[a].x + r[a].toX) / 2) && near(e.z, (i[a].z + r[a].toZ) / 2),
        ),
        "Linear halfway positions after1.5sec",
      ),
      check(
        actors.every((e, a) => e.hp === l[a] && e.mp === c[a]),
        "No combat damage or passive MP while moving",
      ),
      check(
        t === h && !d && kiraBombs.includes(u) && m.x === f,
        "Combat clock, events and bombs wait",
      ));
    for (let e = 0; e < 179; e++) step(STEP, !0);
    (check(!!bitesMovement, "Still moving before3sec"),
      step(STEP, !0),
      check(!bitesMovement && bitesInvertUntil === t, "Movement and inversion end together at3sec"),
      check(
        actors.every((e, a) => near(e.x, r[a].toX) && near(e.z, r[a].toZ)),
        "All actors reach exact assigned corners",
      ));
    const E = a.x;
    (step(STEP, !1), check(t > h && a.x !== E, "Normal movement resumes on next step"));
    for (let e = 0; e < 12; e++) step(STEP, !1);
    (check(d, "Pending actions resume after transition"),
      ([a, o] = setup()),
      (a.hp = 600),
      (a.sp = 120),
      castSkill(a, !0),
      step(0.5, !1),
      clearKira(),
      check(!bitesMovement && 0 === bitesInvertUntil, "Reset cancels transition"),
      ([a, o] = setup()),
      (a.hp = 600),
      (a.sp = 120),
      castSkill(a, !0),
      step(4, !1),
      check(
        !bitesMovement && actors.every((e) => Math.abs(e.x) <= W / 2 - actorRadius(e)),
        "Large step clamps to corner destination",
      ),
      resetState(
        ["kira", "kira", "tanjiro", "jotaro"].map((e, a) =>
          makeActor(
            CHARACTER_DATABASE.findIndex((a) => a.id === e),
            a,
          ),
        ),
      ),
      (manual = !0),
      (stormUntil = 0),
      (nextPotion = nextStorm = 1 / 0),
      ([a, o, n, s] = actors),
      (a.hp = 1e3),
      (a.mp = 35),
      (o.hp = 1100),
      (o.mp = 50),
      (n.hp = 900),
      (n.mp = 40),
      (s.hp = 1e3),
      (s.mp = 60),
      (t = 2),
      recordKiraHistory(),
      (t = 12),
      (a.hp = 400),
      (a.mp = 20),
      (a.sp = 120),
      (o.hp = 333),
      (o.mp = 17),
      (n.hp = 444),
      (n.mp = 29),
      (s.hp = 0),
      (s.mp = 11),
      (s.alive = !1),
      recordKiraHistory());
    const x = actors.slice(1).map((e) => ({ hp: e.hp, mp: e.mp, alive: e.alive }));
    (check(castSkill(a, !0), "Self-only rewind cast"),
      check(1e3 === a.hp && 35 === a.mp, "Caster restores own historical HP and MP"),
      check(
        actors
          .slice(1)
          .every((e, a) => e.hp === x[a].hp && e.mp === x[a].mp && e.alive === x[a].alive),
        "Living opponents, other Kira and dead opponent retain current HP/MP",
      ),
      check(4 === bitesMovement.paths.length, "Self-only restoration still moves all characters"));
    for (let e = 0; e < 180; e++) step(STEP, !0);
    check(
      actors.slice(1).every((e, a) => e.hp === x[a].hp && e.mp === x[a].mp),
      "Other HP/MP unchanged halfway through transition",
    );
    for (let e = 0; e < 180; e++) step(STEP, !0);
    return (
      check(
        !bitesMovement &&
          actors
            .slice(1)
            .every((e, a) => e.hp === x[a].hp && e.mp === x[a].mp && e.alive === x[a].alive),
        "Other HP/MP unchanged at3sec; no opponent revival",
      ),
      resetState(
        ["tanjiro", "kira"].map((e, a) =>
          makeActor(
            CHARACTER_DATABASE.findIndex((a) => a.id === e),
            a,
          ),
        ),
      ),
      ([o, a] = actors),
      (o.hp = 800),
      (o.mp = 23),
      (a.hp = 1050),
      (a.mp = 31),
      (t = 1),
      recordKiraHistory(),
      (t = 11),
      (a.hp = 500),
      (a.mp = 4),
      (a.sp = 120),
      (o.hp = 345),
      (o.mp = 12),
      recordKiraHistory(),
      check(
        castSkill(a, !0) && 1050 === a.hp && 31 === a.mp && 345 === o.hp && 12 === o.mp,
        "Self-only rewind works outside player1 slot",
      ),
      e
    );
  });
}

function runKiraTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push(o);
      },
      setup = (e = ["kira", "tanjiro"]) => {
        (resetState(
          e.map((e, a) =>
            makeActor(
              CHARACTER_DATABASE.findIndex((a) => a.id === e),
              a,
            ),
          ),
        ),
          (manual = !0),
          (mode = e.length),
          (headless = !0),
          (stormUntil = 0),
          (nextPotion = nextStorm = 1 / 0));
        for (const [e, a] of actors.entries())
          ((a.x = 6 * e - 6), (a.z = 0), (a.dx = 1), (a.dz = 0), (a.d = { ...a.d, speed: 0 }));
        return actors;
      },
      advance = (e) => {
        for (let a = 0; a < Math.round(e / STEP); a++) step(STEP, !1);
      },
      a = CHARACTER_DATABASE.find((e) => "kira" === e.id);
    check(
      "1200/84/120/45/42" === [a.maxHp, a.maxMp, a.maxSp, a.baseDamage, a.speed].join("/"),
      "Kira stats",
    );
    const o = Math.random;
    let n, s;
    try {
      (([n, s] = setup()),
        (n.x = 0),
        (s.x = 4),
        (n.mp = 90),
        (Math.random = () => 0),
        check(castSkill(n, !1) && 0 === n.mp && n.castName.includes("러쉬"), "MP random rush"),
        advance(1.5),
        check(s.hp === s.maxHp - 216, "Rush eight punches at27"),
        ([n, s] = setup()),
        (n.mp = 90),
        (Math.random = () => 0.99),
        check(castSkill(n, !1) && n.firstBombArmed && 0 === n.mp, "MP random first bomb"));
    } finally {
      Math.random = o;
    }
    (([n, s] = setup()),
      useFirstBomb(n),
      hurt(n, s, 45, "collision"),
      settle(),
      check(
        1 === kiraBombs.length && !n.firstBombArmed && s.hp === s.maxHp - 45,
        "Contact installs bomb without immediate detonation",
      ),
      (t = 2.99),
      updateKiraObjects(0),
      settle(),
      check(s.hp === s.maxHp - 45 && 1 === kiraBombs.length, "Bomb waits full three seconds"),
      (t = 3),
      updateKiraObjects(0),
      settle(),
      check(s.hp === s.maxHp - 145 && !kiraBombs.length, "Timer explosion adds100"),
      updateKiraObjects(0.1),
      settle(),
      check(s.hp === s.maxHp - 145, "Expired bomb hits once"),
      ([n, s] = setup()),
      useFirstBomb(n),
      hurt(n, s, 45, "collision"),
      settle(),
      (t = 0.3),
      hurt(n, s, 45, "collision"),
      settle(),
      check(!kiraBombs.length && s.hp === s.maxHp - 190, "Second contact triggers additional100"),
      ([n, s] = setup()),
      useFirstBomb(n),
      kiraContact(n, s),
      (s.alive = !1),
      updateKiraObjects(0),
      check(!kiraBombs.length, "Dead target bomb cleanup"),
      ([n, s] = setup()),
      (n.x = -12),
      (s.x = 12),
      useSheerHeartAttack(n),
      updateKiraObjects(0.1),
      check(Math.abs(sheerBombs[0].x + 10.5) < 1e-8, "SHA speed15"),
      (t = 5),
      updateKiraObjects(0),
      settle(),
      check(
        !sheerBombs.length && 1 === kiraBlasts.length && s.hp === s.maxHp,
        "SHA expiry creates explosion",
      ),
      (s.x = -10.5),
      (t = 5.3),
      updateKiraObjects(0),
      check(damageQueue[0]?.specialHit, "SHA damage retains special origin"),
      settle(),
      check(s.hp === s.maxHp - 150 && n.hp === n.maxHp, "Residual explosion enemy150 ownerimmune"),
      (t = 5.4),
      updateKiraObjects(0),
      settle(),
      check(s.hp === s.maxHp - 150, "Explosion damages each target once"),
      (t = 5.51),
      updateKiraObjects(0),
      check(!kiraBlasts.length, "Explosion lasts0.5 seconds"),
      ([n, s] = setup()),
      (n.x = 0),
      (s.x = 2),
      useSheerHeartAttack(n),
      updateKiraObjects(0),
      settle(),
      check(!sheerBombs.length && s.hp === s.maxHp - 150, "SHA contact explosion"),
      ([n, s] = setup()),
      (n.hp = 601),
      (n.sp = 120),
      check(castSkill(n, !0) && 1 === sheerBombs.length && !n.bitesUsed, "Above50 percent SHA"),
      ([n, s] = setup()),
      (n.hp = 600),
      (n.sp = 120),
      check(
        castSkill(n, !0) && n.bitesUsed && !sheerBombs.length && 0 === n.sp,
        "At50 percent Bites once consumes SP",
      ),
      check(1200 === n.hp && s.hp === s.maxHp && 0 === n.mp, "Early rewind restores battle start"),
      advance(3),
      (n.hp = 100),
      (n.sp = 120),
      check(castSkill(n, !0) && 1 === sheerBombs.length && n.bitesUsed, "After Bites always SHA"),
      ([n, s] = setup(["kira", "tanjiro", "zenitsu", "jotaro"])));
    const i = actors[2],
      r = actors[3];
    ((n.hp = 1e3),
      (n.mp = 33),
      (s.hp = 700),
      (s.mp = 22),
      (t = 5),
      recordKiraHistory(),
      (t = 15),
      (n.hp = 300),
      (n.mp = 89),
      (n.sp = 120),
      (s.hp = 0),
      (s.mp = 0),
      (s.alive = !1),
      (i.sp = 77),
      (r.sp = 88),
      recordKiraHistory(),
      check(castSkill(n, !0), "Ten second rewind cast"),
      check(
        1e3 === n.hp && 33 === n.mp && 0 === s.hp && 0 === s.mp && !s.alive,
        "Restores only caster10s HP/MP; dead opponent stays dead",
      ),
      check(0 === n.sp && 77 === i.sp && 88 === r.sp, "Rewind does not restore SP"),
      advance(3),
      check(4 === new Set(actors.map((e) => e.x + "," + e.z)).size, "Four distinct corners"),
      check(
        actors.every(
          (e) => Math.abs(e.x) <= W / 2 - actorRadius(e) && Math.abs(e.z) <= H / 2 - actorRadius(e),
        ),
        "Corners respect actor radius",
      ),
      check(
        !bitesMovement && 15 === bitesInvertUntil && n.bitesUsed,
        "Color inversion ends after3sec and flag persists",
      ),
      (t = 26),
      recordKiraHistory(),
      check(
        2 === kiraHistory.length && 15 === kiraHistory[0].time,
        "History retains nearest preceding snapshot",
      ),
      clearKira(),
      check(
        !(
          kiraHistory.length ||
          kiraBombs.length ||
          sheerBombs.length ||
          kiraBlasts.length ||
          0 !== bitesInvertUntil
        ),
        "Reset clears all Kira state",
      ),
      ([n, s] = setup()),
      (n.mp = 83),
      check(
        !castSkill(n, !1) && !n.firstBombArmed && !events.length,
        "Insufficient MP cannot cast",
      ),
      (n.sp = 119),
      check(!castSkill(n, !0), "Insufficient SP cannot cast"));
    for (let e = 0; e < 4; e++) {
      setup(["kira", "jotaro", "emperor_luffy", "law"]);
      for (const e of actors)
        e.d = { ...e.d, speed: CHARACTER_DATABASE.find((a) => a.id === e.d.id).speed };
      let a = !0;
      for (let e = 0; e < 3600; e++) {
        if (e % 120 == 0) for (const e of actors) (mpGain(e, 30), spGain(e, 30));
        (step(STEP, !0),
          (a =
            a &&
            actors.every(
              (e) =>
                Number.isFinite(e.hp) &&
                Number.isFinite(e.mp) &&
                Number.isFinite(e.x) &&
                Number.isFinite(e.z),
            )));
      }
      check(a, "Finite multi-character combat " + e);
    }
    return e;
  });
}

function runKuzanRadiusTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push(o);
      },
      near = (e, a) => Math.abs(e - a) < 1e-6,
      setup = () => (
        resetState(
          ["kuzan", "tanjiro"].map((e, a) =>
            makeActor(
              CHARACTER_DATABASE.findIndex((a) => a.id === e),
              a,
            ),
          ),
        ),
        (manual = !0),
        (stormUntil = 0),
        (nextStorm = nextPotion = 1 / 0),
        (actors[0].x = 0),
        (actors[0].z = 0),
        (actors[1].x = 8.01),
        (actors[1].z = 0),
        actors
      );
    let [a, o] = setup();
    (useIceAge(a),
      check(!o.iceFreeze, "Outside floor radius8 is unaffected"),
      (o.x = 8),
      updateIceFloors(),
      check("age" === o.iceFreeze?.kind, "Floor radius8 boundary freezes"),
      (a.x = 8),
      check(70 === speedOf(a), "Owner boost within radius8"),
      (a.x = 8.01),
      check(40 === speedOf(a), "No owner boost outside radius8"),
      clearKuzan(),
      ([a, o] = setup()),
      spawnIceWall({ owner: a, x: 0, z: 0 }),
      check(5 === iceWalls[0].until, "Wall duration5sec"),
      (o.x = 10),
      (o.dx = -1),
      (o.dz = 0));
    let n = roomTravelLimit(o, { x: -1, z: 0 }, 30);
    return (
      check(near(n, 3.8), "Fast inward movement stops at radius5 plus body radius"),
      (o.x -= n),
      resolveIceWallContact(o),
      settle(),
      check(o.x >= 6.199999 && o.hp === o.maxHp - 40, "Wall reflects and deals40 outside"),
      (o.x = 10),
      (o.dx = -1),
      dash(o, { x: 0, z: 0 }, 40, 120, 1, 0),
      advanceActors(0.1),
      settle(),
      check(Math.hypot(o.x, o.z) >= 6.199999, "Dash cannot enter solid wall"),
      (o.dash = null),
      (o.busy = 0),
      (o.x = 10),
      (o.dx = -1),
      pushActor(o, { x: -1, z: 0 }, 25),
      check(Math.hypot(o.x, o.z) >= 6.199999, "Knockback cannot enter solid wall"),
      ([a, o] = setup()),
      (o.x = 0),
      spawnIceWall({ owner: a, x: 0, z: 0 }),
      check(Math.hypot(o.x, o.z) >= 6.2, "Wall formation expels opponent already inside"),
      check(0 === a.x && 0 === a.z, "Caster remains free inside own wall"),
      ([a, o] = setup()),
      (o.x = W / 2 - actorRadius(o)),
      (o.z = H / 2 - actorRadius(o)),
      spawnIceWall({ owner: a, x: W / 2 - 1, z: H / 2 - 1 }),
      check(
        Math.abs(o.x) <= W / 2 - actorRadius(o) &&
          Math.abs(o.z) <= H / 2 - actorRadius(o) &&
          Math.hypot(o.x - iceWalls[0].x, o.z - iceWalls[0].z) >= 6.2,
        "Corner wall expels into arena rather than out of bounds",
      ),
      e
    );
  });
}

function runKuzanBalanceTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push(o);
      };
    (resetState(
      ["kuzan", "tanjiro", "zenitsu"].map((e, a) =>
        makeActor(
          CHARACTER_DATABASE.findIndex((a) => a.id === e),
          a,
        ),
      ),
    ),
      (manual = !0),
      (stormUntil = 0),
      (nextPotion = nextStorm = 1 / 0));
    const [a, o, n] = actors;
    ((a.x = a.z = o.z = n.z = 0),
      (o.x = 8),
      (n.x = 8.01),
      useIceAge(a),
      check(!!o.iceFreeze && !n.iceFreeze, "Radius8 includes8 excludes8.01"),
      check(5 === iceFloors[0].until, "Floor lasts exactly5sec"),
      (t = 2),
      updateKuzanObjects(0),
      settle(),
      check(!o.iceFreeze && o.hp === o.maxHp - 90, "First freeze still ends with90 damage"),
      (o.x = 9),
      updateIceFloors(),
      (o.x = 6),
      (n.x = 6),
      updateIceFloors(),
      check(!o.iceFreeze && !!n.iceFreeze, "Each opponent freezes once independently per cast"),
      (t = 4),
      updateKuzanObjects(0),
      settle(),
      check(n.hp === n.maxHp - 90 && !n.iceFreeze, "Second opponent receives its own90 damage"));
    const s = o.hp,
      i = n.hp;
    return (
      (o.x = n.x = 9),
      updateIceFloors(),
      (o.x = n.x = 6),
      updateIceFloors(),
      check(
        !o.iceFreeze && !n.iceFreeze,
        "Repeated exit/re-entry cannot freeze either opponent again",
      ),
      (t = 5),
      updateKuzanObjects(0),
      settle(),
      check(
        !iceFloors.length && o.hp === s && n.hp === i,
        "No extra shatter damage after once-per-cast freeze",
      ),
      useIceAge(a),
      check(!!o.iceFreeze && !!n.iceFreeze, "New cast resets allowance for every opponent"),
      clearKuzan(),
      spawnIceWall({ owner: a, x: 0, z: 0 }),
      (t = 9.999),
      updateKuzanObjects(0),
      check(1 === iceWalls.length, "Wall still exists just before5sec"),
      (t = 10),
      updateKuzanObjects(0),
      check(!iceWalls.length, "Wall expires exactly5sec after creation"),
      e
    );
  });
}

function runKuzanTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push(o);
      },
      near = (e, a) => Math.abs(e - a) < 1e-6,
      setup = (e = ["kuzan", "tanjiro"]) => {
        (resetState(
          e.map((e, a) =>
            makeActor(
              CHARACTER_DATABASE.findIndex((a) => a.id === e),
              a,
            ),
          ),
        ),
          (manual = !0),
          (stormUntil = 0),
          (nextStorm = nextPotion = 1 / 0));
        for (const [e, a] of actors.entries())
          ((a.x = 24 * e - 12), (a.z = 0), (a.dx = 1), (a.dz = 0));
        return actors;
      },
      advance = (e) => {
        for (let a = 0; a < Math.round(e / STEP); a++) step(STEP, !1);
      },
      a = Math.random;
    let o, n;
    try {
      const e = CHARACTER_DATABASE.find((e) => "kuzan" === e.id);
      (check(
        "1250/40/50/100/140" === [e.maxHp, e.speed, e.baseDamage, e.maxMp, e.maxSp].join("/"),
        "Kuzan stats and25th roster",
      ),
        ([o, n] = setup()),
        (o.mp = 100),
        (Math.random = () => 0),
        check(castSkill(o, !1) && 1 === iceFloors.length && 0 === o.mp, "Random IceAge MP"),
        ([o, n] = setup()),
        (o.mp = 100),
        (Math.random = () => 0.99),
        check(castSkill(o, !1) && 1 === iceBirds.length && 0 === o.mp, "Random Pheasant MP"),
        (Math.random = () => 0.5),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 7),
        useIceAge(o),
        check(5 === iceFloors[0].until && 70 === speedOf(o), "Ice floor5sec and owner speed+30"),
        check(
          "age" === n.iceFreeze?.kind && near(speedOf(n), n.d.speed - 35),
          "Enemy entry freezes and slows35",
        ));
      const s = n.hp;
      ((t = 1.99),
        updateKuzanObjects(0),
        settle(),
        check(n.hp === s && n.iceFreeze, "Age waits full2sec"),
        (t = 2),
        updateKuzanObjects(0),
        settle(),
        check(
          n.hp === s - 90 && !n.iceFreeze && speedOf(n) === n.d.speed,
          "Age shatter90 and restores speed",
        ),
        (t = 2.1),
        updateKuzanObjects(0),
        settle(),
        check(!n.iceFreeze && n.hp === s - 90, "Remaining on floor does not repeatedly freeze"),
        (n.x = 25),
        updateKuzanObjects(0),
        (n.x = 7),
        updateKuzanObjects(0),
        check(!n.iceFreeze, "Re-entry does not freeze twice during one cast"),
        (o.x = 25),
        check(40 === speedOf(o), "Owner boost ends outside floor"),
        (t = 5),
        updateKuzanObjects(0),
        settle(),
        check(!iceFloors.length && 40 === speedOf(o), "Floor expires5sec"),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 25),
        useIceAge(o),
        check(!n.iceFreeze, "Outside radius20 stays unfrozen"));
      const i = clippedIcePolygon(W / 2 - 1, H / 2 - 1, 10);
      (check(
        i.length >= 4 &&
          i.every((e) => Math.abs(e.x) <= W / 2 + 1e-6 && Math.abs(e.z) <= H / 2 + 1e-6),
        "Ice polygon clipped to arena boundaries",
      ),
        ([o, n] = setup()),
        (o.x = -10),
        (n.x = 12),
        usePheasantBeak(o, n, { x: n.x, z: n.z }),
        updateKuzanObjects(0.1),
        check(near(iceBirds[0].x, -3) && near(iceBirds[0].remaining, 3), "Pheasant speed70"),
        updateKuzanObjects(3 / 70),
        check(
          !iceBirds.length &&
            1 === iceWalls.length &&
            near(iceWalls[0].x, 0) &&
            5 === iceWalls[0].until,
          "Pheasant distance10 becomes5sec wall",
        ));
      const r = iceWalls[0];
      ((n.x = 13), (n.z = 0), (n.dx = -1), (n.dz = 0));
      let l = roomTravelLimit(n, { x: -1, z: 0 }, 10);
      (check(near(l, 6.8), "Swept outer wall collision radius5 plus actor radius"),
        (n.x -= l),
        resolveIceWallContact(n),
        settle(),
        check(n.hp === n.maxHp - 40 && n.dx > 0, "Wall40 and reflects heading"),
        (t = 0.3),
        (n.dx = -1),
        (l = roomTravelLimit(n, { x: -1, z: 0 }, 1)),
        (n.x -= l),
        resolveIceWallContact(n),
        settle(),
        check(n.hp === n.maxHp - 80, "New wall collision40 again"),
        (o.x = 13),
        check(10 === roomTravelLimit(o, { x: -1, z: 0 }, 10), "Wall owner passes freely"),
        (n.x = 0),
        (n.dx = 1),
        resolveIceWallContact(n),
        check(Math.hypot(n.x - r.x, n.z - r.z) >= 6.2, "Existing inside enemy is expelled outside"),
        (t = 5),
        updateKuzanObjects(0),
        check(!iceWalls.length, "Wall ends5sec after formation"),
        ([o, n] = setup()),
        (o.x = -10),
        (n.x = 10),
        (o.sp = 170),
        check(
          castSkill(o, !0) && 0 === o.sp && 0 === speedOf(o) && !iceBalls.length,
          "Iceball0.5sec stationary windup",
        ),
        advance(0.49),
        check(!iceBalls.length, "No early Iceball"),
        step(STEP, !1),
        step(STEP, !1),
        check(1 === iceBalls.length, "Iceball launches after0.5sec"));
      const c = iceBalls[0];
      n.z = 5;
      const h = c.z;
      (updateKuzanObjects(0.01),
        check(c.z > h, "Iceball homes toward moving target"),
        (c.x = n.x),
        (c.z = n.z),
        updateKuzanObjects(0),
        settle(),
        check(
          !iceBalls.length && n.hp === n.maxHp - 90 && ballFrozen(n),
          "Iceball90 and5sec freeze",
        ),
        (n.mp = n.d.maxMp),
        (n.sp = n.d.maxSp),
        check(!castSkill(n, !1) && !castSkill(n, !0), "Frozen actor cannot use skills"));
      const d = n.x,
        u = n.z;
      (advance(0.5),
        check(n.x === d && n.z === u && 0 === speedOf(n), "Ball frozen target remains in place"),
        pushActor(n, { x: 1, z: 0 }, 5),
        check(n.x === d, "Ball freeze prevents knockback"));
      const m = n.iceFreeze.until;
      ((t = m),
        updateKuzanObjects(0),
        settle(),
        check(
          !n.iceFreeze && n.hp === n.maxHp - 90,
          "Ball naturally ends5sec without extra damage",
        ));
      for (const e of [!1, !0]) {
        (([o, n] = setup()), freezeActor(o, n, "ball"));
        const a = o.hp,
          s = n.hp;
        (e
          ? (hurt(n, o, 50, "collision"), hurt(o, n, 50, "collision"))
          : (hurt(o, n, 50, "collision"), hurt(n, o, 50, "collision")),
          settle(),
          check(
            o.hp === a && n.hp === s - 140 && !n.iceFreeze,
            "Owner collision immunity + basic50 + shatter90 order=" + e,
          ));
      }
      [o, n] = setup(["kuzan", "tanjiro", "zenitsu"]);
      const f = actors[2];
      (freezeActor(o, n, "ball"),
        hurt(f, n, 50, "collision"),
        hurt(n, f, 50, "collision"),
        settle(),
        check(
          ballFrozen(n) && f.hp === f.maxHp - 50,
          "Other attackers cannot trigger owner-only shatter or immunity",
        ),
        ([o, n] = setup()),
        freezeActor(o, n, "ball"));
      let E = !1;
      (schedule(n, 0.1, () => {
        E = !0;
      }),
        (t = 0.2),
        runDueEvents(),
        check(!E && 1 === events.length, "Frozen actor pending action waits"),
        (t = 5),
        updateKuzanObjects(0),
        runDueEvents(),
        check(E, "Pending action resumes at thaw"),
        ([o, n] = setup(["kuzan", "gojo"])),
        freezeActor(o, n, "ball"),
        (n.mp = 70),
        (n.sp = 90),
        check(!castHollowPurple(n), "Rare cast also blocked during freeze"),
        ([o, n] = setup()),
        useIceAge(o),
        usePheasantBeak(o, n, { x: 0, z: 0 }),
        freezeActor(o, n, "ball"),
        (o.hp = 0),
        settle(),
        check(
          !iceFloors.length && !iceBirds.length && !n.iceFreeze,
          "Owner death clears terrain, flight and freezes",
        ),
        ([o, n] = setup()),
        useIceAge(o),
        freezeActor(o, n, "ball"),
        clearKuzan(),
        check(
          !(
            iceFloors.length ||
            iceWalls.length ||
            iceBirds.length ||
            iceBalls.length ||
            n.iceFreeze
          ),
          "Reset clears all Kuzan state",
        ));
      for (const e of [
        ["kuzan", "naoya", "law", "gojo"],
        ["kuzan", "kuzan", "emperor_luffy", "jotaro"],
      ]) {
        (setup(e),
          actors.forEach((e, a) => {
            ((e.x = a % 2 ? 10 : -10), (e.z = a < 2 ? -10 : 10));
          }),
          (Math.random = a));
        let o = !0;
        for (let e = 0; e < 7200; e++) {
          if (e % 240 == 0) for (const e of actors) (mpGain(e, 100), spGain(e, 100));
          (step(STEP, !0),
            (o = o && actors.every((e) => [e.x, e.z, e.hp, e.mp, e.sp].every(Number.isFinite))));
        }
        check(o, "60sec mixed combat " + e.join("/"));
      }
    } finally {
      Math.random = a;
    }
    return e;
  });
}

function runBorsalinoTests() {
  return withIsolatedBattleState(() => {
    const e = [],
      check = (a, o) => {
        if (!a) throw Error(o);
        e.push(o);
      },
      near = (e, a) => Math.abs(e - a) < 1e-6,
      setup = (e = ["borsalino", "tanjiro"]) => {
        (resetState(
          e.map((e, a) =>
            makeActor(
              CHARACTER_DATABASE.findIndex((a) => a.id === e),
              a,
            ),
          ),
        ),
          (manual = !0),
          (stormUntil = 0),
          (nextStorm = nextPotion = 1 / 0));
        for (const [e, a] of actors.entries())
          ((a.x = 20 * e - 10), (a.z = 0), (a.dx = 1), (a.dz = 0), (a.d = { ...a.d, speed: 0 }));
        return actors;
      },
      advance = (e) => {
        for (let a = 0; a < Math.round(e / STEP); a++) step(STEP, !1);
      },
      a = Math.random;
    let o, n;
    try {
      const e = CHARACTER_DATABASE.find((e) => "borsalino" === e.id);
      (check(
        "1250/100/150/47/48" === [e.maxHp, e.maxMp, e.maxSp, e.speed, e.baseDamage].join("/"),
        "Borsalino stats",
      ),
        check(
          140 === CHARACTER_DATABASE.find((e) => "kuzan" === e.id).maxSp,
          "Kuzan SP140",
        ),
        ([o, n] = setup()),
        (o.mp = 100),
        (Math.random = () => 0),
        check(
          castSkill(o, !1) && 0 === o.mp && 12 === shots.length,
          "Random radial skill consumes MP",
        ),
        check(
          shots.every((e) => 50 === e.speed && near(e.r, 0.15 * R) && 2 === e.bounces),
          "12 orbs size15percent speed50 two bounces",
        ),
        check(
          12 === new Set(shots.map((e) => Math.atan2(e.dz, e.dx).toFixed(5))).size,
          "Fan twelve directions",
        ),
        check(0 === speedOf(o) && 1 === o.rootUntil, "One-second stationary cast"),
        ([o, n] = setup()),
        (o.dx = 0),
        (o.dz = -1),
        (o.mp = 100),
        (Math.random = () => 0.99),
        check(
          castSkill(o, !1) &&
            "mirror" === shots[0].lightType &&
            0 === shots[0].dx &&
            -1 === shots[0].dz,
          "Random mirror follows facing heading",
        ),
        check(
          70 === shots[0].speed && 10 === shots[0].bounces && near(shots[0].r, 0.66),
          "Mirror70 with ten reflections and1.5times previous radius",
        ),
        (Math.random = () => 0.5),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 14),
        (n.z = 14));
      let s = lightShot(o, "radial", { x: 1, z: 0 }, new Map());
      const i = W / 2 - s.r;
      (advanceLightShot(s, (i + 1) / 50),
        check(
          1 === s.bounces && -1 === s.dx && near(s.x, i - 1),
          "Orb first reflection retains remaining frame travel",
        ),
        check(
          advanceLightShot(s, (2 * i) / 50) && 0 === s.bounces && 1 === s.dx && near(s.x, 1 - i),
          "Orb survives second reflection and retains travel",
        ),
        check(!advanceLightShot(s, (2 * i) / 50), "Orb disappears at third wall"),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 0),
        (n.z = 14),
        (s = lightShot(o, "mirror", { x: 1, z: 0 })));
      const r = W - 2 * s.r,
        l = W / 2 - s.r;
      for (let e = 0; e < 10; e++) {
        const a = void 0;
        check(
          advanceLightShot(s, (0 === e ? l + 0.1 : r) / 70),
          "Mirror survives bounce " + (e + 1),
        );
      }
      (check(0 === s.bounces && !advanceLightShot(s, r / 70), "Mirror removed at eleventh wall"),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 5));
      const c = new Map();
      for (let e = 0; e < 12; e++)
        ((s = lightShot(o, "radial", { x: 1, z: 0 }, c)), advanceLightShot(s, 0.1));
      (settle(),
        check(
          n.hp === n.maxHp - 120 && 120 === c.get(n),
          "Per-cast per-target cap120 across twelve impacts",
        ),
        (s = lightShot(o, "radial", { x: 1, z: 0 }, new Map())),
        advanceLightShot(s, 0.1),
        settle(),
        check(n.hp === n.maxHp - 150, "Next cast has separate damage allowance"),
        ([o, n] = setup(["borsalino", "tanjiro", "zenitsu"])));
      const h = actors[2];
      ((o.x = 0), (n.x = 5), (h.x = 5), (n.z = 0), (h.z = 8));
      const d = new Map();
      for (const e of [n, h])
        for (let a = 0; a < 7; a++)
          ((s = lightShot(o, "radial", unit(e.x - o.x, e.z - o.z), d)), advanceLightShot(s, 0.3));
      (settle(),
        check(
          n.hp === n.maxHp - 120 && h.hp === h.maxHp - 120,
          "Independent120 cap for each opponent",
        ),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 5),
        (o.power = 2));
      const u = new Map();
      for (let e = 0; e < 12; e++)
        ((s = lightShot(o, "radial", { x: 1, z: 0 }, u)), advanceLightShot(s, 0.1));
      (settle(),
        check(n.hp === n.maxHp - 120, "Actual damage cap120 survives challenge damage scaling"),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 5),
        (s = lightShot(o, "mirror", { x: 1, z: 0 })),
        check(!advanceLightShot(s, 0.2), "Mirror stops at first opponent"),
        settle(),
        check(
          n.hp === n.maxHp - 100 && near(o.x, 5 - actorRadius(n) - s.r) && 0 === o.z,
          "Mirror100 and teleports to exact contact",
        ),
        ([o, n] = setup(["borsalino", "tanjiro", "zenitsu"])),
        (o.x = 0),
        (n.x = 5),
        (actors[2].x = 8),
        (s = lightShot(o, "mirror", { x: 1, z: 0 })),
        advanceLightShot(s, 0.3),
        settle(),
        check(
          n.hp === n.maxHp - 100 && actors[2].hp === actors[2].maxHp,
          "Mirror cannot damage through first target",
        ),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = -5),
        (s = lightShot(o, "mirror", { x: 1, z: 0 })),
        advanceLightShot(s, 0.7),
        settle(),
        check(n.hp === n.maxHp - 100 && o.x < 0, "Mirror reflection can hit and teleport"),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 8));
      const m = o.hp;
      ((s = lightShot(o, "radial", { x: -1, z: 0 }, new Map())),
        advanceLightShot(s, 0.6),
        settle(),
        check(o.hp === m, "Light projectiles cannot hit owner after reflection"),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 5),
        (o.sp = 150),
        check(
          castSkill(o, !0) && 0 === o.sp && o.lightSwordRush && 0.5 === o.rootUntil && !o.dash,
          "SP150 sword and0.5sec windup",
        ),
        advance(0.49),
        check(!o.dash, "No early sword dash"),
        advance(0.02),
        check(
          "lightSword" === o.dash?.extraType &&
            0 === o.dash.damage &&
            "function" == typeof o.dash.onHit &&
            near(o.dash.speed, 100),
          "Sword dash uses per-cast contact damage after preparation",
        ),
        advance(1),
        check(
          !o.dash && !o.lightSwordRush && n.hp === n.maxHp - 296,
          "Three dashes deal200 then48 then48 and finish cleanly",
        ),
        ([o, n] = setup()),
        (o.x = -8),
        (n.x = 0),
        useAmaNoMurakumo(o),
        (t = 0.5),
        runDueEvents());
      let f = 0,
        E = o.x;
      for (let e = 0; e < 200 && o.lightSwordRush; e++)
        (advanceActors(STEP), settle(), (f += Math.abs(o.x - E)), (E = o.x));
      (check(near(f, 45) && !o.dash && !o.lightSwordRush, "Three times distance15"),
        ([o, n] = setup()),
        (o.sp = 149),
        (o.mp = 99),
        check(
          !castSkill(o, !0) && !castSkill(o, !1) && !shots.length,
          "Insufficient gauges do not cast",
        ),
        ([o, n] = setup()),
        useYasakaniMagatama(o),
        (o.hp = 0),
        settle(),
        check(!shots.length, "Owner death clears light projectiles"),
        ([o, n] = setup()),
        useAmaNoMurakumo(o),
        resetState([makeActor(0, 0), makeActor(1, 1)]),
        check(
          !shots.length && !events.length && !actors.some((e) => e.lightSwordRush),
          "Battle reset clears sword windup and shots",
        ));
      for (const e of [
        ["borsalino", "kuzan", "law", "gojo"],
        ["borsalino", "borsalino", "kira", "naoya"],
      ]) {
        (setup(e),
          actors.forEach((e, a) => {
            ((e.x = a % 2 ? 10 : -10),
              (e.z = a < 2 ? -10 : 10),
              (e.d = { ...e.d, speed: CHARACTER_DATABASE.find((a) => a.id === e.d.id).speed }));
          }),
          (Math.random = a));
        let o = !0;
        for (let e = 0; e < 7200; e++) {
          if (e % 240 == 0) for (const e of actors) (mpGain(e, 100), spGain(e, 150));
          (step(STEP, !0),
            (o = o && actors.every((e) => [e.hp, e.x, e.z, e.mp, e.sp].every(Number.isFinite))));
        }
        check(o, "60sec mixed light combat " + e.join("/"));
      }
      (([o, n] = setup()),
        (o.x = 0),
        (o.z = 0),
        (o.dx = -1),
        (o.dz = 0),
        (n.x = 3),
        (n.z = 4),
        useYasakaniMagatama(o, n, { x: n.x, z: n.z }));
      const x = unit(n.x - o.x, n.z - o.z),
        T = shots.map(
          (e) => (180 * Math.atan2(x.x * e.dz - x.z * e.dx, x.x * e.dx + x.z * e.dz)) / Math.PI,
        );
      (check(
        12 === shots.length && near(T[0], -100) && near(T[11], 100),
        "Fan aims at opponent with inclusive minus100/plus100 endpoints",
      ),
        check(
          T.slice(1).every((e, a) => near(e - T[a], 200 / 11)),
          "Fan spacing exactly200/11 degrees",
        ),
        check(
          shots.every((e) => 30 === e.damage && 2 === e.bounces) &&
            shots.every((e) => e.cap === shots[0].cap),
          "Fan retains30 damage, two reflections and shared cap120",
        ),
        ([o, n] = setup()),
        (o.x = o.z = -W / 2 + R),
        (n.x = 0),
        (n.z = 100));
      const M = lightShot(o, "mirror", unit(1, 1)),
        g = (W - 2 * M.r) * Math.SQRT2,
        S = (W - R - M.r) * Math.SQRT2;
      let w = !0;
      for (let e = 0; e < 10; e++) {
        const a = (0 === e ? S + 0.001 : g) / 70;
        ((t += a), (w = w && advanceLightShot(M, a)));
      }
      (check(
        w && 0 === M.bounces && t > 6,
        "Diagonal mirror can complete10 reflections beyond old6sec timeout",
      ),
        check(!advanceLightShot(M, g / 70), "Diagonal mirror stops at eleventh wall"),
        ([o, n] = setup()),
        (o.x = -8),
        (n.x = 0),
        useAmaNoMurakumo(o),
        (t = 0.5),
        runDueEvents(),
        advanceExtraDash(o, 0.08),
        settle(),
        check(n.hp === n.maxHp - 200, "First sword contact deals200 without basic damage added"),
        advanceExtraDash(o, 0.01),
        settle(),
        check(
          n.hp === n.maxHp - 200,
          "Overlapping target cannot take repeated damage within one dash",
        ),
        advanceExtraDash(o, 0.06),
        settle(),
        advanceExtraDash(o, 0.08),
        settle(),
        check(n.hp === n.maxHp - 248, "Second dash contact deals only basic48"),
        advanceExtraDash(o, 0.07),
        settle(),
        advanceExtraDash(o, 0.15),
        settle(),
        check(
          n.hp === n.maxHp - 296 && !o.lightSwordRush,
          "Third dash contact has no additional200 damage",
        ),
        useAmaNoMurakumo(o),
        (t += 0.5),
        runDueEvents(),
        advanceExtraDash(o, 0.15),
        settle(),
        check(n.hp === n.maxHp - 496, "New sword cast restores first-contact200 allowance"),
        ([o, n] = setup(["borsalino", "tanjiro", "zenitsu"])),
        (o.x = -8),
        (n.x = -2),
        (actors[2].x = 3),
        useAmaNoMurakumo(o),
        (t = 0.5),
        runDueEvents(),
        advanceExtraDash(o, 0.15),
        settle(),
        check(
          n.hp === n.maxHp - 200 && actors[2].hp === actors[2].maxHp - 200,
          "Each opponent has an independent first-contact200 allowance",
        ),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 5),
        (s = lightShot(o, "radial", { x: 1, z: 0 }, new Map())),
        check(!advanceLightShot(s, 0.2), "Orb still disappears immediately on opponent contact"),
        settle(),
        check(n.hp === n.maxHp - 30, "Orb contact damage30"),
        ([o, n] = setup()),
        (o.x = -8),
        (n.x = 0),
        useAmaNoMurakumo(o),
        check(0 === reduction(o), "Sword windup does not grant dash protection"),
        (t = 0.5),
        runDueEvents());
      let y = o.hp;
      (hurt(n, o, 100),
        settle(),
        check(0.35 === reduction(o) && o.hp === y - 65, "Sword dash reduces incoming skill damage by 35%"),
        (y = o.hp),
        hurt(n, o, 100, "collision"),
        settle(),
        check(o.hp === y - 65, "Sword dash reduces incoming basic collision damage by 35%"),
        advanceExtraDash(o, 0.15),
        settle(),
        check(
          0.35 === reduction(o) && 2 === o.lightSwordRush.count,
          "Second sword dash retains35percent protection",
        ),
        advanceExtraDash(o, 0.15),
        settle(),
        check(
          0.35 === reduction(o) && 3 === o.lightSwordRush.count,
          "Third sword dash retains35percent protection",
        ),
        advanceExtraDash(o, 0.15),
        settle(),
        (y = o.hp),
        hurt(n, o, 100),
        settle(),
        check(0 === reduction(o) && o.hp === y - 100, "Sword protection ends with final dash"),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 5),
        (s = lightShot(o, "mirror", { x: 1, z: 0 })),
        check(0 === reduction(o), "Mirror flight does not grant early protection"),
        advanceLightShot(s, 0.2),
        settle(),
        (y = o.hp),
        hurt(n, o, 100),
        hurt(n, o, 100, "collision"),
        settle(),
        check(
          near(o.extraReduce.until, t + 1) && 0.8 === o.extraReduce.value && o.hp === y - 40,
          "Teleport starts one second of80percent protection for skill and collision damage",
        ),
        (t += 0.999),
        (y = o.hp),
        hurt(n, o, 100),
        settle(),
        check(o.hp === y - 20, "Mirror protection remains active just before expiry"),
        (t += 0.001),
        (y = o.hp),
        hurt(n, o, 100),
        settle(),
        check(0 === reduction(o) && o.hp === y - 100, "Mirror protection ends at one second"),
        ([o, n] = setup()),
        (o.x = 0),
        (n.x = 5),
        (s = lightShot(o, "mirror", { x: 1, z: 0 })),
        advanceLightShot(s, 0.2),
        settle(),
        useAmaNoMurakumo(o),
        (t = 0.5),
        runDueEvents(),
        (y = o.hp),
        hurt(n, o, 100),
        settle(),
        check(
          near(reduction(o), 0.8) && o.hp === y - 20,
          "Mirror and sword use strongest protection without stacking",
        ),
        (t = 1),
        (y = o.hp),
        hurt(n, o, 100),
        settle(),
        check(
          0.35 === reduction(o) && o.hp === y - 65,
          "Sword35percent protection remains after mirror80percent expires",
        ));
    } finally {
      Math.random = a;
    }
    return e;
  });
}

function runLegacyRegressionTests() {
  const e = captureBattleState();
  ((headless = !0), (manual = !0));
  let a = [];
  const check = (e, o) => {
      if (!e) throw Error(o);
      a.push("PASS · " + o);
    },
    setup = () => {
      resetState([makeActor(0, 0), makeActor(1, 1)]);
      for (const e of actors) ((e.d = { ...e.d, speed: 0 }), (e.dx = 1), (e.dz = 0));
      return ((actors[0].x = 0), (actors[0].z = 0), (actors[1].x = 8), (actors[1].z = 0), actors);
    };
  try {
    (check(
      CHARACTER_DATABASE.length === new Set(CHARACTER_DATABASE.map((e) => e.id)).size,
      "고유 캐릭터 ID",
    ),
      check(3 === segmentDistance(2, 3, 0, 0, 4, 0), "고속 이동 선분 판정"));
    let [e, o] = setup();
    for (let e = 0; e < 120; e++) step(STEP, !1);
    (check(Math.abs(e.mp - 6) < 1e-7 && 0 === e.sp, "1초 MP +6 / SP 자연 충전 없음"),
      ([e, o] = setup()),
      (e.x = W),
      (e.z = 0),
      checkWallBounce(e),
      check(
        3 === e.sp && Math.abs(e.x - (W / 2 - R)) < 1e-8 && e.dx < 0,
        "정사각형 경계 반사·SP 충전",
      ),
      checkWallBounce(e),
      check(3 === e.sp, "벽 중복 충전 방지"),
      ([e, o] = setup()),
      (e.x = 8),
      (o.x = -8));
    for (let e = 0; e < 1201; e++) step(STEP, !1);
    (check(
      8 === e.x &&
        Math.abs(stormUntil - 12) < 1e-8 &&
        Math.abs(stormX) <= 0.15 * W &&
        Math.abs(stormZ) <= 0.15 * H,
      "폭풍 10초 주기·2초 지속·중앙 부근·정지 속력 유지",
    ),
      ([e, o] = setup()),
      (o.x = 2),
      resolveBallCollision(e, o),
      settle(),
      check(
        e.hp === e.maxHp - o.d.baseDamage && o.hp === o.maxHp - e.d.baseDamage && 10 === e.mp && 8 === e.sp,
        "기본 충돌 상호 피해 / MP·SP",
      ),
      resolveBallCollision(e, o),
      settle(),
      check(e.hp === e.maxHp - o.d.baseDamage && o.hp === o.maxHp - e.d.baseDamage, "접촉 유지 중 피해 중복 없음"),
      ([e, o] = setup()),
      buff(o, 2, { reduce: 0.5 }),
      hurt(e, o, 150),
      settle(),
      check(o.maxHp - 75 === o.hp, "피해 감소 50%"),
      ([e, o] = setup()),
      (e.hp = 10),
      hurt(o, e, 100),
      heal(e, 120),
      settle(),
      check(!e.alive && 0 === e.hp, "사망 후 회복·부활 없음"),
      ([e, o] = setup()),
      (e.mp = e.d.maxMp),
      (e.sp = e.d.maxSp),
      check(
        castSkill(e, !0) && 0 === e.sp && 100 === e.mp && !castSkill(e, !1),
        "SP 비용 / 기술 중첩 금지",
      ));
    for (let a = 0; a < CHARACTER_DATABASE.length; a++)
      for (const o of [!1, !0]) {
        resetState([makeActor(a, 0), makeActor((a + 1) % CHARACTER_DATABASE.length, 1)]);
        for (const e of actors)
          ((e.d = { ...e.d, speed: 0 }),
            (e.hp = e.maxHp = 1e4),
            (e.x = 5 * e.slot),
            (e.z = 0),
            (e.dx = 1),
            (e.dz = 0));
        ((e = actors[0]),
          (e.mp = e.d.maxMp),
          (e.sp = e.d.maxSp),
          check(castSkill(e, o), e.d.short + " " + (o ? "SP" : "MP") + " 발동"));
        for (let e = 0; e < 1440; e++) step(STEP, !1);
        check(
          !e.dash &&
            e.busy <= t + 1e-6 &&
            0 === shots.length &&
            0 === events.length &&
            actors.every((e) => Number.isFinite(e.hp) && Number.isFinite(e.x)),
          e.d.short + " " + (o ? "SP" : "MP") + " 종료 / 상태 정상",
        );
      }
    (check(Math.abs(W * H - 1044.48) < 1e-7, "기존보다 면적 15% 추가 감소"),
      check(
        CHARACTER_DATABASE.slice(0, 9).every(
          (e, a) => Math.abs(e.speed - [35.2, 44.8, 40.6, 39.6, 42, 38, 41.1, 40, 40][a]) < 1e-7,
        ),
        "기본 이동 속도 및 덴지 패치 속도",
      ),
      resetState([makeActor(3, 0), makeActor(1, 1)]),
      ([e, o] = actors),
      (e.x = e.z = 0),
      (o.x = 10),
      (o.z = 0),
      (e.sp = e.d.maxSp),
      (e.d = { ...e.d, speed: 0 }),
      (o.d = { ...o.d, speed: 0 }),
      (e.hp = e.maxHp / 2),
      (e.mp = e.d.maxMp),
      castSkill(e, !1),
      check(
        e.d.skill.includes("선인모드 나선수리검") && 1 === shots.length && 100 === shots[0].damage,
        "선인모드 이름·수리검 피해 100",
      ),
      check(
        6 === e.buff.until && 0.2 === reduction(e) && Math.abs(e.buff.speed - 43.68) < 1e-7,
        "6초 강화·20% 피해 감소 유지",
      ),
      (o.z = 8),
      step(STEP, !1),
      check(shots[0].dz > 0, "움직인 적에게 유도"),
      (e.buff.speed = 0));
    const n = o.hp;
    for (let e = 0; e < 120 && shots.length; e++) step(STEP, !1);
    (check(o.hp === n - 100 && 0 === shots.length, "수리검 1회 적중 후 소멸"),
      resetState([makeActor(5, 0), makeActor(1, 1)]),
      ([e, o] = actors));
    for (const e of actors) ((e.d = { ...e.d, speed: 0 }), (e.x = 10 * e.slot), (e.z = 0));
    e.mp = e.d.maxMp;
    const s = o.hp;
    const origRand = Math.random;
    Math.random = () => 0;
    try { castSkill(e, !1); } finally { Math.random = origRand; }
    for (let e = 0; e < 150; e++) step(STEP, !1);
    (check(o.hp === s - 150, "개틀링건 30 피해 × 5"), (e.sp = e.d.maxSp), castSkill(e, !0));
    for (let e = 0; e < 180; e++) step(STEP, !1);
    (check(o.hp === s - 370, "기어3 110 피해 × 2"),
      resetState([makeActor(6, 0), makeActor(1, 1)]),
      ([e, o] = actors),
      (e.mp = e.d.maxMp),
      castSkill(e, !1),
      (t = 0.71),
      runDueEvents(),
      check(
        6 === extraShots.length && extraShots.every((e) => 40 === e.remaining && 50 === e.damage),
        "파괴살 공식 6불꽃·사거리40·피해50",
      ),
      ([e, o] = setup()),
      (e.sp = e.d.maxSp),
      castSkill(e, !0),
      events.shift().fn(),
      check(24 === e.dash.remaining && 10.8 === e.dash.width && 200 === e.dash.damage, "탄지로 SP 돌진 거리24·폭10.8·피해200"),
      (o.x = 8),
      endDash(e),
      settle(),
      check(o.maxHp - 100 === o.hp, "탄지로 SP 폭발 반경11"),
      ([e, o] = setup()),
      (e.mp = e.d.maxMp),
      castSkill(e, !1),
      events.shift().fn(),
      settle(),
      check(o.maxHp - 170 === o.hp, "탄지로 MP 반경11"),
      resetState([makeActor(4, 0), makeActor(1, 1)]),
      ([e, o] = actors),
      (e.hp = e.maxHp / 2),
      (e.mp = e.d.maxMp),
      (e.sp = e.d.maxSp),
      castSkill(e, !1),
      check(
        0 === e.mp && e.sp === e.d.maxSp && 5 === e.buff.until && 0.5 === reduction(e),
        "스사노오 MP 사용·기존 방어 유지",
      ),
      resetState([makeActor(4, 0), makeActor(1, 1)]),
      ([e, o] = actors),
      (e.hp = e.maxHp / 2),
      (e.x = e.z = o.z = 0),
      (o.x = 11),
      (e.mp = e.d.maxMp),
      castSkill(e, !1),
      events.shift().fn(),
      settle(),
      check(o.maxHp - 75 === o.hp, "스사노오 피해 75·반경 15"),
      resetState([makeActor(7, 0), makeActor(1, 1)]),
      ([e, o] = actors),
      (e.x = e.z = 0),
      (o.x = 8),
      (o.z = 0));
    const oldRandom = Math.random;
    Math.random = () => 0;
    try {
      useChainsawRush(e, o);
    } finally {
      Math.random = oldRandom;
    }
    (check(e.dash.remaining === 12 && e.dash.damage === 70, "덴지 현재 돌진 거리12·피해70"),
      endDash(e),
      check(!!e.dash, "덴지 연속 두 번째 돌진"),
      endDash(e),
      check(!e.denjiAttack && !e.dash, "덴지 연속 돌진 종료"),
      useSharkRider(e),
      check(collisionDamage(e) === 90 && reduction(e) === 0.3, "덴지 상어 충돌90·감소30%"),
      resetState([makeActor(8, 0), makeActor(1, 1)]),
      ([e, o] = actors),
      (e.mp = e.d.maxMp),
      castSkill(e, !1),
      check(4 === events.length, "에어샷 4회 예약"));
    for (const e of events) e.fn();
    check(
      4 === shots.length &&
        shots.every((e) => 50 === e.remaining && 45 === e.damage && !e.homingTarget),
      "에어샷 사거리 50·직선·45 피해",
    );
    const c = { x: shots[0].dx, z: shots[0].dz };
    ((o.z = -o.z),
      step(STEP, !1),
      check(
        shots.length > 0 && shots[0].dx === c.x && shots[0].dz === c.z,
        "에어샷 발사 후 유도하지 않음",
      ),
      resetState([makeActor(8, 0), makeActor(1, 1)]),
      ([e, o] = actors),
      (e.x = -10),
      (e.z = 0),
      (o.x = 10),
      (o.z = 0),
      (e.sp = e.d.maxSp),
      castSkill(e, !0),
      settle(),
      check(
        !e.dash && 1 === e.rootUntil && 0 === speedOf(e) && o.hp === o.maxHp - 140,
        "델라웨어 정지·거대 주먹 140 피해",
      ),
      (t = 1),
      check(speedOf(e) === e.d.speed, "델라웨어 1초 후 이동 복원"),
      resetState([makeActor(4, 0), makeActor(1, 1)]),
      ([e, o] = actors),
      (e.hp = e.maxHp / 2));
    for (const e of actors) ((e.d = { ...e.d, speed: 0 }), (e.dx = e.dz = 0));
    ((e.sp = e.d.maxSp),
      (e.mp = 35),
      castSkill(e, !0),
      check(
        0 === e.sp && 35 === e.mp && 1 === o.burns.length,
        "아마테라스 SP 소비·가장 가까운 적 적용",
      ));
    const h = o.hp;
    for (let e = 0; e < 119; e++) step(STEP, !1);
    (check(o.hp === h, "흑염 첫 1초 이전 피해 없음"),
      step(STEP, !1),
      check(o.hp === h - 4, "흑염 1중첩 초당 HP 4 감소"),
      (e.sp = e.d.maxSp),
      castSkill(e, !0),
      check(2 === o.burns.length, "흑염 중첩 허용"));
    for (let e = 0; e < 120; e++) step(STEP, !1);
    (check(o.hp === h - 15, "흑염 2중첩 초당 HP 11 감소"),
      (e.alive = !1),
      buff(o, 10, { reduce: 0.5 }));
    for (let e = 0; e < 120; e++) step(STEP, !1);
    (check(o.hp === h - 26, "시전자 사망 후 유지·고정 HP 감소"), (o.hp = 5));
    for (let e = 0; e < 120; e++) step(STEP, !1);
    (check(!o.alive && 0 === o.hp && 0 === o.burns.length, "대상 사망 시 흑염 종료"),
      resetState([makeActor(4, 0), makeActor(1, 1)]),
      check(
        actors.every((e) => 0 === e.burns.length),
        "새 경기 흑염 초기화",
      ),
      (manual = !1));
    for (const e of [2, 3, 4]) {
      resetState(
        Array.from({ length: e }, (a, o) => makeActor((o + e + 5) % CHARACTER_DATABASE.length, o)),
      );
      for (let e = 0; e < 14400 && actors.filter((e) => e.alive).length > 1; e++) step();
      check(
        actors.every(
          (e) =>
            e.hp >= 0 &&
            e.mp <= e.d.maxMp + 1e-7 &&
            e.sp <= e.d.maxSp &&
            Math.abs(e.x) <= W / 2 - R + 0.01 &&
            Math.abs(e.z) <= H / 2 - R + 0.01,
        ),
        e + "인 120초 시뮬레이션 경계·게이지 불변식",
      );
    }
    return a;
  } finally {
    restoreBattleState(e);
  }
}

function runCharacterRegressionTests() {
  const e = captureBattleState(),
    a = [],
    check = (e, o) => {
      if (!e) throw Error(o);
      a.push("PASS · " + o);
    },
    eq = (e, a) => Math.abs(e - a) < 1e-6;
  ((headless = !0), (manual = !0));
  const setup = (e = [9, 0]) => {
      resetState(e.map((e, a) => makeActor(e, a)));
      for (const e of actors)
        ((e.d = { ...e.d, speed: 0 }),
          (e.hp = e.maxHp = 1e4),
          (e.x = 9 * e.slot),
          (e.z = 0),
          (e.dx = 1),
          (e.dz = 0));
      return actors;
    },
    advance = (e) => {
      for (let a = 0; a < Math.round(e / STEP); a++) step(STEP, !1);
    };
  try {
    let [e, o] = setup();
    (check(
      "1300/60/160,1300/74/130,1000/80/155,1200/100/120" ===
        ["yuji", "todo", "megumi", "yuta"].map((id) => CHARACTER_DATABASE.find((character) => character.id === id))
          .map((e) => [e.maxHp, e.maxMp, e.maxSp].join("/"))
          .join(","),
      "신규 4명 HP·MP·SP",
    ),
      (e.mp = 60),
      castSkill(e, !1),
      check(
        e.blackFlash && !skillEventLog.some((e) => "impact" === e.phase),
        "흑섬 사용 시 강화 대기 / 충돌 이벤트 없음",
      ),
      (e.x = W),
      checkWallBounce(e),
      check(e.blackFlash, "흑섬 벽 충돌 미소비"),
      (e.x = 0),
      (o.x = 2),
      resolveBallCollision(e, o),
      settle(),
      check(
        9890 === o.hp &&
          !e.blackFlash &&
          1 === skillEventLog.filter((e) => "impact" === e.phase).length,
        "흑섬 다음 캐릭터 충돌 2배·1회 이벤트",
      ),
      (o.x = 9),
      resolveBallCollision(e, o),
      (t += 0.3),
      (o.x = 2),
      resolveBallCollision(e, o),
      settle(),
      check(9835 === o.hp, "흑섬 이후 기본 충돌 피해 55"),
      ([e, o] = setup()),
      (e.hp = 9e3),
      (e.sp = 180),
      castSkill(e, !0),
      advance(0.49),
      check(
        !attackZones.length && 0 === e.x && 0 === speedOf(e),
        "복마어주자 0.5초 정지·선행 피해 없음",
      ),
      advance(0.02),
      check(
        5 === attackZones.length && 9830 === o.hp && 9050 === e.hp,
        "복마어주자 검기 5개 / 피해 170 / 회복 50",
      ),
      check(
        attackZones.every((e) => 0 === e.x && 0 === e.z && eq(e.until, 1)),
        "복마어주자 시전자 발원·검기 0.5초",
      ));
    const n = attackZones.map((e) => Math.atan2(e.ez - e.z, e.ex - e.x));
    (check(
      5 === n.length && n.every((e, a) => eq(e, ((a - 2) * Math.PI * 25) / 180)),
      "복마어주자 상대 방향 중심 ±50도·25도 간격",
    ),
      advance(0.5),
      check(
        !attackZones.length && 9830 === o.hp && 9050 === e.hp,
        "복마어주자 대상별 중복 타격 방지 / 종료",
      ));
    for (const a of [!1, !0]) {
      (([e, o] = setup([10, 0])),
        (e.x = 5),
        (e.z = 7),
        (o.x = -12),
        (o.z = -12),
        (e.mp = 80),
        (e.sp = 130),
        castSkill(e, a),
        advance(a ? 1.7 : 1.1));
      const n = skillEventLog.filter((e) => "clap" === e.phase),
        s = a ? 0.2 : 0.4;
      (check(
        n.length === (a ? 8 : 3) && n.every((e, a) => eq(e.time, a * s)),
        "토도 " + (a ? "SP 8회·0.2초" : "MP 3회·0.4초"),
      ),
        check(
          n.every((e, a) =>
            a % 3 == 0
              ? eq(e.to.x, e.from.x) && eq(e.to.z, -e.from.z)
              : a % 3 == 1
                ? eq(e.to.x, -e.from.x) && eq(e.to.z, e.from.z)
                : eq(e.to.x, -e.from.x) && eq(e.to.z, -e.from.z),
          ),
          "토도 매 박수 직전 좌표 기준 대칭",
        ));
    }
    (([e, o] = setup([10, 0])),
      (e.x = 5),
      (e.z = 7),
      (o.x = 5),
      (o.z = 0),
      (e.mp = 80),
      castSkill(e, !1),
      updateZones(),
      settle(),
      check(
        9890 === o.hp &&
          attackZones[0].width === 2.4 * R &&
          eq(
            Math.hypot(attackZones[0].ex - attackZones[0].x, attackZones[0].ez - attackZones[0].z),
            14,
          ),
        "토도 잔상 판정 폭 20% 확대·이동거리·피해 110",
      ),
      updateZones(),
      settle(),
      check(9890 === o.hp, "토도 잔상 재적중 방지"),
      check(!rectHits({ x: 5, z: 9.5 }, 5, 7, 5, -7, 2 * R), "잔상 사각형 끝점 바깥 판정"),
      ([e, o] = setup([11, 0])),
      (e.mp = 80));
    const s = Math.random;
    Math.random = () => 0;
    try {
      castSkill(e, !1);
    } finally {
      Math.random = s;
    }
    (check(2 === summons.length, "옥견 2마리 소환"),
      (summons[1].x = summons[1].z = -10),
      (summons[1].d.speed = 0));
    let i = summons[0];
    (check(
      eq(i.r, 0.7 * R) && 96 === i.d.speed && 6 === i.until,
      "옥견 반지름·기존 배율 속도·6초 수명",
    ),
      (i.x = 0),
      (i.z = 0),
      (i.d.speed = 0),
      (o.x = 1),
      updateSummons(STEP),
      settle(),
      check(1e4 === e.hp && 9970 === o.hp, "옥견 소환자 면역 / 상대 충돌 30"),
      (stormUntil = 2),
      (stormX = 0),
      (stormZ = 9),
      (i.x = 3),
      (i.z = 0));
    const r = i.dz;
    (updateSummons(STEP),
      check(i.dz !== r, "옥견 폭풍 방향 영향"),
      (t = 6),
      updateSummons(STEP),
      check(!summons.length, "옥견 수명 종료"),
      ([e, o] = setup([11, 0])),
      (e.sp = 170),
      castSkill(e, !0));
    let l = summons[0];
    ((l.d.speed = 0),
      (l.x = 0),
      (l.z = 0),
      (o.x = 1),
      (t = 1),
      updateSummons(0),
      settle(),
      check(9930 === o.hp, "마허라 일반 충돌 70"),
      l.contacts.clear(),
      (t = 2),
      updateSummons(0),
      settle(),
      check(
        35 === l.dash.remaining && l.r === R && 9840 === o.hp,
        "마허라 2초 돌진·거리35·피해90만 적용",
      ),
      updateSummons(STEP),
      settle(),
      check(9840 === o.hp, "마허라 돌진 중 같은 상대 1회"),
      advance(0.5),
      check(!l.dash, "마허라 돌진 종료 후 일반 이동"),
      (t = 7),
      updateSummons(STEP),
      check(!summons.length, "마허라 7초 종료"),
      ([e, o] = setup([12, 11])),
      (e.mp = 100),
      castSkill(e, !1),
      check(
        0 === e.mp &&
          "DIVINE_DOG" === e.copiedType &&
          summons[0].owner === e &&
          6 === summons[0].until,
        "모방 옥견의 소유자·수명·MP 1회 소모",
      ),
      ([e, o] = setup([12, 12])),
      (e.mp = 100),
      check(!castSkill(e, !1) && 100 === e.mp, "유타만 존재할 때 재귀 모방·불필요 MP 소모 방지"));
    for (let a = 0; a < 12; a++) {
      [e, o] = setup([12, a]);
      const n = healthSkillType(o, !1, o.d.skillType);
      ((e.mp = 100),
        check(castSkill(e, !1) && e.copiedType === n, "모방 실행: " + o.d.short),
        advance(12),
        check(
          e.busy <= t && !e.dash && !shots.length && !summons.length && !attackZones.length,
          "모방 종료: " + o.d.short,
        ));
    }
    (([e, o] = setup([12, 0])),
      (e.sp = e.d.maxSp),
      castSkill(e, !0),
      (e.mp = 0),
      advance(1),
      check(eq(e.mp, 12) && rikaActive(e), "리카 MP 자연회복 2배"),
      mpGain(e, 10),
      check(eq(e.mp, 32), "리카 충돌 MP 획득 2배"),
      hurt(o, e, 100),
      hurt(e, o, 100, "skill"),
      settle(),
      check(9920 === e.hp && 9890 === o.hp, "리카 방어 20%·일반 스킬 피해 10% 증가"),
      hurt(e, o, 100, "summon"),
      hurt(e, o, 100, "rikaBeam"),
      settle(),
      check(9690 === o.hp, "리카 소환물·특수 빔 미증폭 설정"),
      advance(2),
      check(
        1 === attackZones.length &&
          attackZones[0].width === 2 * R &&
          eq(
            Math.hypot(attackZones[0].ex - attackZones[0].x, attackZones[0].ez - attackZones[0].z),
            80,
          ) &&
          135 === attackZones[0].damage,
        "리카 3초 빔·길이80·폭D·피해135",
      ));
    const c = rikaFollowers[0].x,
      h = rikaFollowers[0].z;
    ((e.x = 5),
      (e.z = 8),
      advance(0.25),
      check(eq(rikaFollowers[0].x, c) && eq(rikaFollowers[0].z, h), "리카 빔 발사 시 제자리 정지"),
      advance(3),
      check(
        !rikaActive(e) && !rikaFollowers.length && 0 === reduction(e),
        "리카 6초 종료·강화 해제",
      ),
      ([e, o] = setup([11, 0])),
      (e.mp = 80),
      castSkill(e, !1),
      (e.alive = !1),
      updateSummons(STEP),
      check(!summons.length, "시전자 사망 시 식신 제거"),
      setup([9, 10, 11, 12]),
      (manual = !1));
    for (const e of actors) e.d = { ...e.d, speed: 35.2 };
    for (let e = 0; e < 7200; e++) step(STEP, !0);
    return (
      check(
        actors.every(
          (e) =>
            Number.isFinite(e.hp) &&
            e.hp >= 0 &&
            e.mp <= e.d.maxMp &&
            e.sp <= e.d.maxSp &&
            Math.abs(e.x) <= W / 2 - R + 0.01 &&
            Math.abs(e.z) <= H / 2 - R + 0.01,
        ),
        "신규 4인 60초 자동전투 경계·HP·게이지",
      ),
      a
    );
  } finally {
    (clearJjk(), restoreBattleState(e));
  }
}

function runSelfTests() {
  return withIsolatedBattleState(runLegacyRegressionTests);
}

function runJjkTests() {
  return withIsolatedBattleState(runCharacterRegressionTests);
}

function runExtraRegressionTests() {
  const e = captureBattleState(),
    a = [],
    check = (e, o) => {
      if (!e) throw Error(o);
      a.push("PASS · " + o);
    },
    eq = (e, a) => Math.abs(e - a) < 1e-6;
  ((headless = !0), (manual = !0), (mode = 2));
  const setup = (e = "hakari", a = "tanjiro") => {
      resetState([
        makeActor(
          CHARACTER_DATABASE.findIndex((a) => a.id === e),
          0,
        ),
        makeActor(
          CHARACTER_DATABASE.findIndex((e) => e.id === a),
          1,
        ),
      ]);
      for (const e of actors)
        ((e.d = { ...e.d, speed: 0 }),
          (e.hp = e.maxHp = 1e4),
          (e.x = 4 * e.slot),
          (e.z = 0),
          (e.dx = e.dz = 0));
      return ((effects = []), actors);
    },
    advance = (e) => {
      for (let a = 0; a < Math.round(e / STEP); a++) step(STEP, !1);
    },
    cast = (e, a) => {
      ((e[a ? "sp" : "mp"] = a ? e.d.maxSp : e.d.maxMp),
        check(castSkill(e, a), "시전 " + e.d.id + " " + (a ? "SP" : "MP")));
    };
  try {
    (check(
        "1300/60/180,1250/80/130,1100/60/150,1300/80/180,1200/80/160,1350/100/150" ===
          EXTRA_IDS.map((id) => CHARACTER_DATABASE.find((character) => character.id === id))
            .map((e) => [e.maxHp, e.maxMp, e.maxSp].join("/"))
            .join(","),
        "6명 HP·MP·SP",
      ));
    let [e, o] = setup();
    (cast(e, !1),
      advance(0.29),
      check(1e4 === o.hp, "셔터 닫힘 전 무피해"),
      advance(0.02),
      check(9905 === o.hp, "셔터 0.3초 피해 95"),
      advance(0.5),
      check(9905 === o.hp, "셔터 중복 없음"),
      ([e, o] = setup()),
      (e.hp = 9e3));
    const n = Math.random;
    Math.random = () => 0;
    try {
      (cast(e, !0), advance(0.6));
    } finally {
      Math.random = n;
    }
    ((e.mp = 0),
      advance(6),
      check(9300 === e.hp, "잭팟 50 × 6 회복"),
      check(0 === e.sp, "잭팟 SP 증가 없음"),
      check(e.jackpotUntil <= t + 1e-6, "잭팟 종료"),
      ([e, o] = setup()),
      (e.hp = 9e3),
      (Math.random = () => 0.99));
    try {
      (cast(e, !0), advance(0.6));
    } finally {
      Math.random = n;
    }
    const castProjectileBranch = actor => {
      Math.random = () => .25;
      try {
        cast(actor, false);
      } finally {
        Math.random = n;
      }
    };
    (check(9100 === e.hp && e.mp === e.d.maxMp, "추첨 실패 HP 100·MP 최대"),
      ([e, o] = setup("zoro")),
      (o.x = 1),
      castProjectileBranch(e),
      check(
        3 === extraShots.length && extraShots.every((e) => 80 === e.damage && 70 === e.remaining),
        "조로 3검기 수치",
      ),
      updateExtraShots(STEP),
      settle(),
      check(9840 === o.hp, "조로 3검기 최대 160"),
      updateExtraShots(STEP),
      settle(),
      check(9840 === o.hp, "관통 검기 중복 없음"),
      ([e, o] = setup("zoro")),
      (o.x = 8),
      cast(e, !0),
      advance(0.5),
      check(e.dash && 0.4 === reduction(e), "아수라 돌진 피해 감소"),
      advance(1),
      check(9820 === o.hp && !e.dash && 0 === reduction(e), "아수라 180·마무리 없음·벽 종료"),
      ([e, o] = setup("bakugo")),
      (o.x = 8),
      cast(e, !1),
      advance(1),
      check(9850 === o.hp, "폭파 추진 60 + 90"),
      ([e, o] = setup("bakugo")),
      (o.x = 8),
      cast(e, !0),
      check(0.3 === reduction(e), "하우저 준비 보호"),
      advance(2),
      check(9750 === o.hp && !e.dash && 0 === reduction(e), "하우저 폭발 250 1회·보호 종료"),
      ([e, o] = setup("jotaro")),
      cast(e, !1),
      settle(),
      advance(0.49),
      check(1e4 === o.hp && 0 === e.x, "오라오라 0.5초 준비"),
      advance(1.1),
      check(9816 === o.hp, "오라오라 8 × 23"),
      ([e, o] = setup("jotaro")),
      cast(e, !1),
      advance(0.6));
    const s = o.hp;
    ((o.x = -10),
      (o.z = 0),
      advance(1),
      check(o.hp === s, "오라오라 후방 이탈 회피"),
      ([e, o] = setup("jotaro")),
      (o.x = 10),
      (o.burns = [{ a: e, next: 1 }]),
      (o.buff = { until: 3, reduce: 0 }),
      projectile(o, o.x, o.z, e, 30, 0.4, 50, 10, 16777215));
    const i = shots[0];
    (cast(e, !0), advance(0.5), check(!!timeStop, "시간 정지 시작"));
    const r = {
      t: t,
      x: o.x,
      z: o.z,
      mp: o.mp,
      sx: i.x,
      sz: i.z,
      remaining: i.remaining,
      next: nextStorm,
    };
    (advance(1.9),
      check(
        timeStop &&
          eq(t, r.t) &&
          eq(o.x, r.x) &&
          eq(o.z, r.z) &&
          eq(o.mp, r.mp) &&
          eq(i.x, r.sx) &&
          eq(i.z, r.sz) &&
          eq(i.remaining, r.remaining) &&
          nextStorm === r.next,
        "시간·대상·자원·투사체·폭풍 동결",
      ),
      check(1e4 === o.hp, "시간 정지 중 예약 피해 미적용"),
      advance(1.1),
      check(!timeStop && 9775 === o.hp, "시간 재개 총 225"),
      check(eq(t, r.t), "3초는 별도 타이머"),
      advance(0.1),
      check(t > r.t && o.mp > r.mp, "기존 시간·회복 재개"),
      ([e, o] = setup("jotaro", "jotaro")),
      (e.sp = e.d.maxSp),
      (o.sp = o.d.maxSp),
      check(
        castSkill(e, !0) && !castSkill(o, !0) && o.sp === o.d.maxSp,
        "동시 시간 정지 자원 보존",
      ),
      advance(0.5),
      check(!castSkill(o, !0) && o.sp === o.d.maxSp, "정지 중 입력 차단"),
      advance(3),
      (o.busy = t),
      check(castSkill(o, !0), "시간 재개 후 다음 죠타로 시전"),
      ([e, o] = setup("kokushibo")),
      (o.x = 1),
      castProjectileBranch(e),
      check(5 === extraShots.length, "초승달 5검기"),
      updateExtraShots(STEP),
      settle(),
      check(9880 === o.hp, "초승달 상대별 3 × 40 상한"),
      ([e, o] = setup("kokushibo")),
      (o.x = 4),
      cast(e, !0),
      advance(0.6),
      check(9935 === o.hp, "월광난무 회차당 65 상한"),
      advance(0.6),
      check(9805 === o.hp, "월광난무 3회 총 195 상한"),
      ([e, o] = setup("gyomei")),
      (o.x = 8),
      castProjectileBranch(e),
      advance(2),
      check(9760 === o.hp && 0 === extraShots.length, "철구 왕복 100 + 80·충격파 60·회수"),
      ([e, o] = setup("gyomei")),
      (o.x = 5),
      cast(e, !0),
      check(0.4 === reduction(e), "교메이 준비 40% 보호"),
      advance(1.9),
      check(9740 === o.hp && 0 === reduction(e), "교메이 45 × 4 + 80·보호 종료"));
    for (const a of EXTRA_IDS)
      (([e, o] = setup("yuta", a)),
        cast(e, !1),
        advance(4),
        check(e.copiedType === o.d.skillType && e.mp <= e.d.maxMp, "유타 모방 " + a));
    (([e, o] = setup("hakari")),
      (e.jackpotUntil = 6),
      (e.mp = 0),
      mpGain(e, 10),
      check(eq(33, e.mp), "대박 MP 획득 3.3배"),
      (e.hp = 0),
      settle(),
      check(!e.alive && !e.jackpotUntil && !events.some((a) => a.a === e), "사망 지속효과 정리"),
      ([e, o] = setup("jotaro")),
      cast(e, !0),
      advance(0.3),
      resetState([makeActor(0, 0), makeActor(1, 1)]),
      check(
        !(timeStop || pendingTimeStop || extraShots.length || events.length),
        "재시작 상태 정리",
      ));
    for (const a of EXTRA_IDS)
      for (const n of [!1, !0])
        (([e, o] = setup(a)),
          cast(e, n),
          advance(10),
          check(1e4 === e.hp, "시전자 자해 없음 " + a + " " + n));
    return a;
  } finally {
    restoreBattleState(e);
  }
}

function runExtraTests() {
  return withIsolatedBattleState(runExtraRegressionTests);
}

function runRefactorTests() {
  return withIsolatedBattleState(() => {
    const results = [],
      check = (condition, label) => {
        if (!condition) throw Error(label);
        results.push("PASS · " + label);
      };
    for (const corner of [-1, 1])
      for (const dt of [STEP, 1 / 30]) {
        resetState([makeActor(7, 0), makeActor(0, 1)]);
        manual = true;
        stormUntil = 0;
        nextStorm = nextPotion = Infinity;
        const actor = actors[0];
        actor.x = corner * (W / 2 - R);
        actor.z = corner * (H / 2 - R);
        actors[1].x = 0;
        actors[1].z = 0;
        const random = Math.random;
        Math.random = () => 0.99;
        try {
          useChainsawRush(actor, actors[1]);
        } finally {
          Math.random = random;
        }
        for (let i = 0; i < 600 && actor.denjiAttack; i++) {
          t += dt;
          advanceDenjiTriangle(actor, dt);
        }
        check(
          !actor.denjiAttack &&
            actor.busy <= t &&
            Math.abs(actor.x) <= W / 2 - R + 1e-6 &&
            Math.abs(actor.z) <= H / 2 - R + 1e-6,
          "덴지 모서리 삼각돌진 종료 " + corner + " / " + dt,
        );
      }
    rezeZones.push({});
    powerTraps.push({});
    powerBlood.push({});
    shotoWalls.push({});
    hawksFeathers.push({});
    resetState([makeActor(0, 0), makeActor(1, 1)]);
    check(
      !rezeZones.length &&
        !powerTraps.length &&
        !powerBlood.length &&
        !shotoWalls.length &&
        !hawksFeathers.length &&
        !events.length,
      "재시작 캐릭터 오브젝트·예약 초기화",
    );
    return results;
  });
}


function runBleachTests(){return withIsolatedBattleState(()=>{
 headless=true;manual=true;mode=2;
 const out=[],check=(ok,name)=>{if(!ok)throw Error(name);out.push(name);};
 const setup=(id='toshiro',other='ichigo')=>{resetState([makeActor(CHARACTER_DATABASE.findIndex(c=>c.id===id),0),makeActor(CHARACTER_DATABASE.findIndex(c=>c.id===other),1)]);const [a,b]=actors;a.x=a.z=0;b.x=7;b.z=0;a.dx=1;a.dz=0;b.dx=-1;b.dz=0;return [a,b];};
 const damage=()=>{settle();};
 check(BLEACH_IDS.every(id=>CHARACTER_DATABASE.some(c=>c.id===id&&c.anime==='블리치')),'4명 등록·블리치 분류');
 let [a,b]=setup();
 useToshiroWall(a);
 check(!a.bleachFields,'빙벽 선딜');
 t=.3;runDueEvents();
 const wall=a.bleachFields[0];
 check(wall.until===6.3&&wall.x===7&&wall.z===0,'빙벽 거리 7·6초 유지');
 let hp=b.hp;
 b.x=5;resolveBleachWalls(b,{x:12,z:0});damage();
 check(hp-b.hp===80&&b.x>8.9&&Math.abs(b.bleachLockUntil-t-.3)<1e-8,'빙벽 최초 80·0.3초 정지');
 b.x=5;resolveBleachWalls(b,{x:12,z:0});damage();
 check(hp-b.hp===80,'같은 접촉 중복 없음');
 t=.61;b.x=5;resolveBleachWalls(b,{x:12,z:0});damage();
 check(hp-b.hp===95&&Math.abs(b.bleachLockUntil-t-.2)<1e-8,'빙벽 재충돌 15·0.2초 정지');
 a.x=9;resolveBleachWalls(a,{x:0,z:0});check(a.x===9,'시전자 벽 통과');
 const dummy={a:b,x:12,z:0,dx:-1,dz:0,speed:80,remaining:25,r:.2};check(bleachBlockShots([dummy],.1).length===0,'적 투사체 빙벽 차단');check(bleachBlockShots([{...dummy,a}],.1).length===1,'시전자 투사체 통과');
 [a,b]=setup();b.x=14;
 useTensoJurin(a);t=.4;runDueEvents();damage();
 const field=a.bleachFields[0];
 check(field.follow===a&&b.hp===b.maxHp,'눈보라 시전자 위치에서 생성');
 a.x=2;t=.5;updateBleach(.1);
 check(field.x===2&&field.follow===a,'최초 접촉 전 시전자 추적');
 b.x=7;t=.6;updateBleach(.1);
 b.x=9;t=.7;updateBleach(.1);
 check(field.follow===b&&field.x===9,'최초 접촉 후 상대 추적');
 check(speedOf(b)===b.d.speed*.75&&speedOf(a)===a.d.speed,'상대만 25% 감속');
 for(let i=1;i<=5;i++){t=.4+i;updateBleach(.01);damage();}
 check(b.hp===b.maxHp-120&&!a.bleachFields.length,'눈보라 초당 30·5초 종료');
 [a,b]=setup();useTensoJurin(a);t=.4;runDueEvents();damage();
 for(let i=1;i<=5;i++){t=.4+i;updateBleach(.01);damage();}
 check(b.hp===b.maxHp-150,'최초 접촉 포함 최대 5회 피해');
 for(const snowy of [false,true]){
   [a,b]=setup();
   if(snowy){useTensoJurin(a);t=.4;runDueEvents();damage();a.busy=t;}
   const start=t;
   useRyusenka(a);t=start+.4;runDueEvents();
   check(a.bleachDash.speed===75&&a.bleachDash.remaining===27&&reduction(a)===.25,'용산가 속도 75·거리 27·피해 감소 25%');
   hp=b.hp;advanceBleachDash(a,.1);damage();
   check(hp-b.hp===60&&!a.bleachDash&&bleachLocked(b),'용산가 첫 적중 60·1초 빙결');
   b.mp=b.d.maxMp;check(castSkill(b,false)===false,'포획 중 스킬 차단');
   t+=1;runDueEvents();damage();
   check(hp-b.hp===(snowy?260:220),'용산가 빙결 종료·눈보라 연계 '+snowy);
 }
 [a,b]=setup();b.z=14;useRyusenka(a);t=.4;runDueEvents();b.z=-14;for(let i=0;i<40;i++){t+=.01;advanceBleachDash(a,.01);}damage();check(!a.bleachDash&&!bleachLocked(b)&&b.hp===b.maxHp,'용산가 빗나감 피해 없음');
 [a,b]=setup('aizen');useKyoka(a);hp=a.hp;hurt(b,a,60,'bleachDot');damage();check(a.hp===hp-60&&!!a.bleachIllusion,'환영은 지속 피해 제외');hp=a.hp;a.x=-5;let enemy=b.hp;hurt(b,a,90);damage();check(a.hp===hp&&a.bleachIllusion===null&&enemy-b.hp===85&&a.x===0&&a.z===0,'환영 1회 파괴·위치 이동·85 반격');hurt(b,a,90);damage();check(a.hp===hp-90,'환영 재발동 없음');
 [a,b]=setup('aizen');useKurohitsugi(a,b);t=.99;updateBleach(.01);check(!bleachLocked(b),'흑관 예고 탈출 가능');t=1;updateBleach(.01);check(bleachLocked(b),'흑관 형성 후 포획');t=2;updateBleach(.01);damage();check(b.hp===b.maxHp-220,'흑관 220 1회');
 [a,b]=setup('aizen');useKurohitsugi(a,b);b.x=-10;t=1;updateBleach(.01);t=2;updateBleach(.01);damage();check(b.hp===b.maxHp,'흑관 예고에서 탈출 시 무피해');
 [a,b]=setup('ichigo');useIchigoBankai(a);check(speedOf(a)===a.d.speed*1.25&&collisionDamage(a,b)===69,'천쇄참월 이동·충돌 강화');a.mp=a.d.maxMp;castSkill(a,false);check(a.castName==='검붉은 월아천충','변신 중 일반기 교체');t=.15;runDueEvents();check(shots[0].damage===170&&shots[0].edge===125,'검붉은 월아 중심170·가장자리125');t=7;check(speedOf(a)===a.d.speed&&collisionDamage(a,b)===49,'변신7초 종료');
 [a,b]=setup('ichigo');useGetsuga(a,b);t=.15;runDueEvents();hp=b.hp;advanceBleachShot(shots[0],.2);damage();check(hp-b.hp===130&&shots[0].speed===60,'월아천충 중심130·속도60');
 [a,b]=setup('ichigo');b.z=4;useGetsuga(a,{x:7,z:0});t=.15;runDueEvents();let s=shots[0];s.dx=1;s.dz=0;hp=b.hp;advanceBleachShot(s,.2);damage();check(hp-b.hp===85,'월아천충 가장자리85');
 [a,b]=setup('byakuya');useSenbonzakura(a,b);for(const s of shots){s.x=b.x;s.z=b.z;advanceBleachShot(s,.001);}damage();check(b.hp===b.maxHp-170,'천본앵 대상별 최대5회170');
 for(const id of BLEACH_IDS){const rand=Math.random;try{for(const r of [.4999,.5]){[a,b]=setup(id);Math.random=()=>r;a.mp=a.d.maxMp;castSkill(a,false);const expected={ichigo:['월아천충','순보 베기'],byakuya:['천본앵','순보 베기'],aizen:['경화수월','창화추'],toshiro:['능진빙벽','천상종림']}[id][r<.5?0:1];check(a.castName===expected,id+' 50% 경계 '+r);}}finally{Math.random=rand;}}
 for(const type of ['ICHIGO_CHOICE','BYAKUYA_CHOICE','AIZEN_CHOICE','TOSHIRO_CHOICE']){[a,b]=setup('yuta');const rand=Math.random;try{for(const n of [.2,.8]){Math.random=()=>n;executeSkill(a,type,b);}}finally{Math.random=rand;}check(!!a.castName,'복사 호환 '+type);}
 [a,b]=setup();useTensoJurin(a);t=.4;runDueEvents();a.bankaiUntil=8;a.bleachIllusion={until:6};resetState([makeActor(0,0),makeActor(1,1)]);check(!events.length&&!shots.length&&!actors.some(a=>a.bleachFields?.length),'재시작 오브젝트·예약 초기화');
 return out;
});}

const SELF_TEST_SUITES = [
  ["runBleachTests",runBleachTests],
  ["runRefactorTests", runRefactorTests],
  ["runDenjiRegressionTests", runDenjiRegressionTests],
  ["runIntegrationTests", runIntegrationTests],
  ["runStateIsolationTests", runStateIsolationTests],
  ["runPatchTests", runPatchTests],
  ["runTrioTests", runTrioTests],
  ["runEmperorTests", runEmperorTests],
  ["runMegumiSummonTests", runMegumiSummonTests],
  ["runHealthSkillTests", runHealthSkillTests],
  ["runInosukeDodgeTests", runInosukeDodgeTests],
  ["runBalanceTests", runBalanceTests],
  ["runKiraSpecialTests", runKiraSpecialTests],
  ["runKiraTests", runKiraTests],
  ["runKuzanRadiusTests", runKuzanRadiusTests],
  ["runKuzanBalanceTests", runKuzanBalanceTests],
  ["runKuzanTests", runKuzanTests],
  ["runBorsalinoTests", runBorsalinoTests],
  ["runSelfTests", runSelfTests],
  ["runJjkTests", runJjkTests],
  ["runExtraTests", runExtraTests],
];

function runAllSelfTests() {
  return SELF_TEST_SUITES.map(([name, run]) => {
    try {
      const checks = withIsolatedBattleState(run);
      return {
        name,
        checks,
        passed: true,
      };
    } catch (error) {
      return {
        name,
        checks: [],
        passed: false,
        error: error.message,
      };
    }
  });
}

function showSelfTestReport() {
  const results = runAllSelfTests(),
    failed = results.filter((result) => !result.passed),
    count = results.reduce((sum, result) => sum + result.checks.length, 0);
  showModal(
    "SELF CHECK",
    failed.length ? failed.length + "개 검사 묶음 실패" : count + "개 검사 통과",
    results.length + "개 검사 묶음 실행 완료",
    [
      [
        "게임 시작",
        () => {
          $("modal").classList.add("hidden");
        },
        true,
      ],
    ],
  );
  $("testReport").textContent = results
    .map((result) =>
      result.passed
        ? result.name + "\n" + result.checks.join("\n")
        : "FAIL · " + result.name + " · " + result.error,
    )
    .join("\n\n");
  $("testReport").classList.remove("hidden");
  return results;
}

function runStateIsolationTests() {
  const saved = captureBattleState(),
    random = Math.random,
    log = [];
  const check = (ok, label) => {
    if (!ok) throw Error(label);
    log.push("PASS · " + label);
  };
  try {
    const actor = {
        powerHeld: {
          mesh: null,
        },
      },
      marker = {
        owner: actor,
        mesh: null,
      };
    actors = [actor];
    powerBlood = [marker];
    powerTraps = [marker];
    rezeZones = [marker];
    shotoWalls = [marker];
    shotoRoads = [marker];
    hawksFeathers = [marker];
    damageOrigin = marker;
    Object.assign(arenaShake, {
      strength: 2,
      remaining: 3,
      age: 4,
    });
    const refs = [actors, powerBlood, powerTraps, rezeZones, shotoWalls, shotoRoads, hawksFeathers];
    const failure = new Error("isolation sentinel");
    try {
      withIsolatedBattleState(() => {
        check(
          [actors, powerBlood, powerTraps, rezeZones, shotoWalls, shotoRoads, hawksFeathers].every(
            (value, i) => value !== refs[i] && value.length === 0,
          ),
          "신규 캐릭터 상태를 별도 배열로 격리",
        );
        resetState([]);
        Math.random = () => 0.123;
        withIsolatedBattleState(() => {
          powerBlood.push(marker);
        });
        check(powerBlood.length === 0, "중첩 검사 상태 복원");
        throw failure;
      });
    } catch (error) {
      if (error !== failure) throw error;
    }
    check(
      [actors, powerBlood, powerTraps, rezeZones, shotoWalls, shotoRoads, hawksFeathers].every(
        (value, i) => value === refs[i] && value.length === 1,
      ) &&
        actor.powerHeld !== null &&
        damageOrigin === marker,
      "예외 후 실제 전투 상태와 참조 복원",
    );
    check(
      arenaShake.strength === 2 &&
        arenaShake.remaining === 3 &&
        arenaShake.age === 4 &&
        Math.random === random,
      "화면 흔들림과 난수 복원",
    );
    return log;
  } finally {
    restoreBattleState(saved);
    Math.random = random;
  }
}

function runDenjiRegressionTests() {
  return withIsolatedBattleState(() => {
    const log = [],
      check = (ok, label) => {
        if (!ok) throw Error(label);
        log.push("PASS · " + label);
      };
    const setup = () => {
      resetState([makeActor(7, 0), makeActor(1, 1)]);
      manual = true;
      stormUntil = 0;
      nextStorm = nextPotion = Infinity;
      actors[0].x = 0;
      actors[0].z = 0;
      actors[1].x = 10;
      actors[1].z = 0;
      return actors;
    };
    for (const [roll, kind] of [
      [0.1, "rush"],
      [0.9, "triangle"],
    ]) {
      const [actor, target] = setup();
      actor.mp = actor.d.maxMp;
      target.hp = target.maxHp = 10000;
      Math.random = () => roll;
      check(
        castSkill(actor, false) && actor.mp === 0 && actor.denjiAttack.kind === kind,
        "덴지 MP 소모 및 " + kind + " 분기",
      );
      if (kind === "rush")
        check(actor.dash.remaining === 12 && actor.dash.damage === 70, "체인소 돌진 거리12·피해70");
      else
        check(
          reduction(actor) === 0.2 && actor.denjiAttack.points.length === 3,
          "삼각 돌진 피해감소20%·세 꼭짓점",
        );
      for (let i = 0; i < 360; i++) step(STEP, false);
      check(
        !actor.denjiAttack && !actor.dash && actor.busy <= t,
        "덴지 " + kind + " 종료·조작 복원",
      );
    }
    const [actor, target] = setup();
    actor.sp = actor.d.maxSp;
    check(
      castSkill(actor, true) &&
        actor.sp === 0 &&
        actor.denjiShark.until === 5 &&
        speedOf(actor) === 80 &&
        reduction(actor) === 0.3,
      "상어 5초·속도80·피해감소30%",
    );
    const hp = actor.hp;
    hurt(target, actor, 100);
    settle();
    check(actor.hp === hp - 70, "상어 탑승 피해감소 적용");
    target.denjiBleed = {
      a: actor,
      until: 3,
      next: 1,
    };
    target.hp = 1000;
    t = 1;
    denjiTicks();
    settle();
    check(target.hp === 997, "체인소 출혈 초당3 피해");
    t = 5 + STEP;
    check(reduction(actor) === 0 && speedOf(actor) === actor.d.speed, "상어 강화 만료");
    return log;
  });
}

function runIntegrationTests() {
  const log = [],
    check = (ok, label) => {
      if (!ok) throw Error(label);
      log.push("PASS · " + label);
    };
  const before = captureBattleState(),
    random = Math.random;
  withIsolatedBattleState(() => {
    accumulator = 123;
    hudTick = 456;
    stormMesh = { marker: true };
    damageOrigin = { marker: true };
    Math.random = () => 0.123;
  });
  check(
    accumulator === before.accumulator &&
      hudTick === before.hudTick &&
      stormMesh === before.stormMesh &&
      damageOrigin === before.damageOrigin &&
      Math.random === random,
    "중첩 검사 후 프레임·폭풍·피해 출처·난수 복원",
  );
  let removed = 0,
    paused = 0;
  const banner = {
      image: {
        remove() {
          removed++;
        },
      },
    },
    voice = {
      pause() {
        paused++;
      },
    };
  activeBanners.push(banner);
  voiceClips.push(voice);
  try {
    withIsolatedBattleState(() => resetState([]));
    check(
      !removed && !paused && activeBanners.includes(banner) && voiceClips.includes(voice),
      "독립 검사가 실제 배너·음원을 중단하지 않음",
    );
  } finally {
    activeBanners.splice(activeBanners.indexOf(banner), 1);
    voiceClips.splice(voiceClips.indexOf(voice), 1);
  }
  const originalBanner = showBanner,
    originalVoice = playVoiceAsset,
    originalExecute = executeSkill;
  const calls = [],
    actor = { d: { id: "tanjiro" } },
    target = {};
  try {
    showBanner = (a, type) => calls.push(["banner", a, type]);
    playVoiceAsset = (type, a) => calls.push(["voice", a, type]);
    executeSkill = (a, type, b) => calls.push(["execute", a, type, b]);
    executeSkillVariant(actor, target, "TEST", { TEST: "테스트 기술" }, true);
    check(
      actor.castName === "테스트 기술" &&
        calls.length === 3 &&
        calls[0][0] === "banner" &&
        calls[1][0] === "voice" &&
        calls[2][0] === "execute" &&
        calls[2][3] === target,
      "기술명·배너·음성·실행 순서 보존",
    );
    calls.length = 0;
    executeSkillVariant(actor, target, "TEST", { TEST: "테스트 기술" }, false);
    check(
      calls.length === 2 && calls.every((call) => call[0] !== "voice"),
      "음성 비활성 기술은 배너와 실행만 수행",
    );
  } finally {
    showBanner = originalBanner;
    playVoiceAsset = originalVoice;
    executeSkill = originalExecute;
  }
  return log;
}

function runRoundRobinBalanceSim(options = {}) {
  const {
    ids = null,
    matchesPerPair = 2,
    maxSeconds = 60,
    lowThreshold = 45,
    highThreshold = 55,
    items = "basic",
  } = options;
  const indices = Array.isArray(ids) && ids.length
    ? ids
        .map(item => (typeof item === "number" ? item : CHARACTER_DATABASE.findIndex(c => c.id === item)))
        .filter(index => Number.isInteger(index) && index >= 0 && index < CHARACTER_DATABASE.length)
    : CHARACTER_DATABASE.map((_, index) => index);
  const uniqueIndices = [...new Set(indices)];
  if (uniqueIndices.length < 2) {
    throw new Error("Balance simulation requires at least 2 valid fighters.");
  }

  return withIsolatedBattleState(() => {
    const savedOptions = { ...matchOptions };
    const savedPractice = practiceActive;
    const savedW = W, savedH = H;
    const stats = new Map(
      uniqueIndices.map(index => {
        const c = CHARACTER_DATABASE[index];
        return [
          c.id,
          {
            id: c.id,
            name: c.name,
            short: c.short,
            wins: 0,
            losses: 0,
            draws: 0,
            matches: 0,
            totalSurvival: 0,
            totalDealt: 0,
            totalTaken: 0,
            totalHealed: 0,
          },
        ];
      }),
    );
    let totalMatches = 0;
    try {
      headless = true;
      manual = false;
      mode = 2;
      stage = 1;
      practiceActive = false;
      matchOptions = { ...matchOptions, speed: 1, manual: false, items };
      setArenaSize(2);
      const maxSteps = Math.max(1, Math.round(maxSeconds / STEP));
      for (let i = 0; i < uniqueIndices.length; i++) {
        for (let j = i + 1; j < uniqueIndices.length; j++) {
          for (let round = 0; round < matchesPerPair; round++) {
            const firstIdx = round % 2 === 0 ? uniqueIndices[i] : uniqueIndices[j];
            const secondIdx = round % 2 === 0 ? uniqueIndices[j] : uniqueIndices[i];
            const pair = randomizeStartingCorners([
              makeBattleActor(firstIdx, 0),
              makeBattleActor(secondIdx, 1),
            ]);
            resetState(pair);
            running = true;
            paused = false;
            const survival = [0, 0];
            for (let s = 0; s < maxSteps; s++) {
              step(STEP, true);
              for (let slot = 0; slot < 2; slot++) {
                if (actors[slot].alive) survival[slot] = t;
              }
              if (actors.filter(a => a.alive).length <= 1) break;
            }
            const [a, b] = actors;
            const recA = stats.get(a.d.id);
            const recB = stats.get(b.d.id);
            recA.matches++;
            recB.matches++;
            recA.totalSurvival += survival[0] || t;
            recB.totalSurvival += survival[1] || t;
            recA.totalDealt += a.combatStats?.dealt || 0;
            recB.totalDealt += b.combatStats?.dealt || 0;
            recA.totalTaken += a.combatStats?.taken || 0;
            recB.totalTaken += b.combatStats?.taken || 0;
            recA.totalHealed += a.combatStats?.healed || 0;
            recB.totalHealed += b.combatStats?.healed || 0;
            if (a.alive && !b.alive) {
              recA.wins++;
              recB.losses++;
            } else if (b.alive && !a.alive) {
              recB.wins++;
              recA.losses++;
            } else {
              recA.draws++;
              recB.draws++;
            }
            totalMatches++;
          }
        }
      }
    } finally {
      matchOptions = savedOptions;
      practiceActive = savedPractice;
      W = savedW;
      H = savedH;
    }

    const fighters = [...stats.values()]
      .map(row => {
        const winRate = row.matches
          ? Number((((row.wins + row.draws * 0.5) / row.matches) * 100).toFixed(1))
          : 0;
        const avgSurvival = row.matches ? Number((row.totalSurvival / row.matches).toFixed(2)) : 0;
        const avgDps = Number((row.totalDealt / Math.max(1, row.totalSurvival)).toFixed(1));
        const tier = winRate > highThreshold ? "OVER" : winRate < lowThreshold ? "UNDER" : "OK";
        return {
          ...row,
          totalDealt: Math.round(row.totalDealt),
          totalTaken: Math.round(row.totalTaken),
          totalHealed: Math.round(row.totalHealed),
          winRate,
          avgSurvival,
          avgDps,
          tier,
        };
      })
      .sort((a, b) => b.winRate - a.winRate || b.avgDps - a.avgDps);

    const outliers = {
      overperforming: fighters.filter(f => f.tier === "OVER"),
      underperforming: fighters.filter(f => f.tier === "UNDER"),
    };
    const lines = [
      `Round-Robin Balance Simulation (${fighters.length} fighters · ${totalMatches} matches · ${matchesPerPair}/pair)`,
      `Target band: ${lowThreshold}%–${highThreshold}% | OVER: ${outliers.overperforming.length} | UNDER: ${outliers.underperforming.length}`,
      "",
      ...fighters.map(
        (f, idx) =>
          `${String(idx + 1).padStart(2, " ")}. [${f.tier.padEnd(5, " ")}] ${f.short.padEnd(8, " ")} ` +
          `WR ${String(f.winRate.toFixed(1)).padStart(5, " ")}% (${f.wins}W-${f.losses}L-${f.draws}D) · ` +
          `Surv ${f.avgSurvival.toFixed(1)}s · DPS ${f.avgDps.toFixed(1)}`,
      ),
    ];
    return {
      matches: totalMatches,
      config: { matchesPerPair, maxSeconds, lowThreshold, highThreshold, items },
      fighters,
      outliers,
      summaryText: lines.join("\n"),
    };
  });
}

function showBalanceSimReport(options = {}) {
  const report = runRoundRobinBalanceSim(options);
  showModal(
    "BALANCE SIMULATOR",
    `밸런스 시뮬레이션 (${report.matches}전)`,
    `목표 구간 ${report.config.lowThreshold}%~${report.config.highThreshold}% · 상회 ${report.outliers.overperforming.length}명 · 하회 ${report.outliers.underperforming.length}명`,
    [["닫기", () => $("modal").classList.add("hidden"), true]],
  );
  const pre = $("testReport");
  if (pre) {
    pre.textContent = report.summaryText;
    pre.classList.remove("hidden");
  }
  return report;
}

if (typeof window !== "undefined" && window.BallFight) {
  Object.assign(window.BallFight, {
    runBleachTests,
    runAllSelfTests,
    showSelfTestReport,
    runRoundRobinBalanceSim,
    showBalanceSimReport,
    runStateIsolationTests,
    runDenjiRegressionTests,
    runIntegrationTests,
    runRefactorTests,
    runBalanceTests,
    runInosukeDodgeTests,
    runHealthSkillTests,
    runMegumiSummonTests,
    runEmperorTests,
    runPatchTests,
    runTrioTests,
    runSelfTests,
    runJjkTests,
    runExtraTests: () => runExtraTests(),
  });
}
})();
