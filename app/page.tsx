
  return (
    <>
      <div
        style={{
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
        }}
      >
        <button
          type="button"
          onClick={
            backToHistory
          }
        >
          ← 過去の試合
        </button>

        <button
          type="button"
          onClick={goHome}
        >
          ホーム
        </button>
      </div>

      <h1>
        vs {game.opponent}
      </h1>

      <p>
        {game.game_date ||
          ""}

        {game.place
          ? ` ｜ ${game.place}`
          : ""}
      </p>

      <Scoreboard
        game={game}
        team={team}
        scores={scores}
      />

      <section className="card">
        <h2>試合記録の削除</h2>
        <p>この試合の得点・打撃・投手記録・オーダーを削除します。選手登録は残ります。</p>
        {deleteError && <div className="notice">{deleteError}</div>}
        <button className="danger" disabled={deletingGame} onClick={deleteThisGame}>
          {deletingGame ? "削除中…" : "この試合を削除"}
        </button>
      </section>

      <button
        className="primary"
        onClick={
          openEditor
        }
      >
        点数を変更
      </button>

      {editOpen && (
        <section className="card">
          <h2>
            点数を変更
          </h2>

          <label>回</label>

          <select
            value={
              editInning
            }
            onChange={(e) =>
              changeEditTarget(
                n(
                  e.target
                    .value
                ),
                editSide
              )
            }
          >
            {Array.from(
              {
                length:
                  maxInning,
              },
              (_, i) =>
                i + 1
            ).map(
              (i) => (
                <option
                  key={i}
                  value={i}
                >
                  {i}回
                </option>
              )
            )}
          </select>

          <label>
            チーム
          </label>

          <select
            value={
              editSide
            }
            onChange={(e) =>
              changeEditTarget(
                editInning,
                e.target
                  .value as
                  | "our"
                  | "their"
              )
            }
          >
            <option value="our">
              {
                team.team_name
              }
            </option>

            <option value="their">
              {
                game.opponent
              }
            </option>
          </select>

          <label style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <input type="checkbox" checked={editNotPlayed} onChange={e => setEditNotPlayed(e.target.checked)} style={{width:20,height:20}} />
            未実施（この回の得点を空欄にする）
          </label>
          <label>得点（0点と未実施は別）</label>

          <input
            disabled={editNotPlayed}
            type="number"
            min={0}
            value={
              editRuns
            }
            onChange={(e) =>
              setEditRuns(
                n(
                  e.target
                    .value
                )
              )
            }
          />

          {scoreError && <div className="notice">{scoreError}</div>}
