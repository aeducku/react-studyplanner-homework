import "./Content.css";

function Content() {
  return (
    <main className="content">
      <div className="content__container">
        <section className="content__section content__section_top">
          <div className="content__intro">
            <h1 className="content__title">Simple study dashboard</h1>
            <p className="content__subtitle">
              I use this page as a small control panel for my day. It shows the
              main tasks, basic progress and a few simple rules I try to follow.
            </p>

            <div className="content__actions">
              <button className="content__button content__button_type_primary">
                Add task
              </button>
              <button className="content__button content__button_type_secondary">
                View week plan
              </button>
            </div>
          </div>

          <aside className="content__panel">
            <h2 className="content__panel-title">Today&apos;s tasks</h2>
            <ul className="content__task-list">
              <li className="content__task">
                <input
                  type="checkbox"
                  className="content__task-checkbox"
                  defaultChecked
                />
                <span className="content__task-text">Finish React homework</span>
              </li>
              <li className="content__task">
                <input type="checkbox" className="content__task-checkbox" />
                <span className="content__task-text">
                  Revise JavaScript basics
                </span>
              </li>
              <li className="content__task">
                <input type="checkbox" className="content__task-checkbox" />
                <span className="content__task-text">Prepare notes for exam</span>
              </li>
            </ul>
          </aside>
        </section>

        <section className="content__section content__section_bottom">
          <article className="content__card">
            <h3 className="content__card-title">Progress</h3>
            <p className="content__card-text">
              I try to complete at least two focused study blocks every day.
              This is not a real app, just a small layout to show how React
              components and CSS work together.
            </p>

            <div className="content__meter">
              <div className="content__meter-header">
                <span className="content__meter-label">Tasks done</span>
                <span className="content__meter-value">1 / 3</span>
              </div>
              <div className="content__meter-bar">
                <div className="content__meter-fill" />
              </div>
            </div>
          </article>

          <article className="content__card">
            <h3 className="content__card-title">Small rules I follow</h3>
            <ul className="content__list">
              <li className="content__list-item">
                One main task at a time, no multitasking.
              </li>
              <li className="content__list-item">
                Short break after each study block.
              </li>
              <li className="content__list-item">
                Quick review of what I learned before I stop.
              </li>
            </ul>
          </article>
        </section>
      </div>
    </main>
  );
}

export default Content;
