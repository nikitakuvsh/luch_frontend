import './History.css';

export default function History() {
    return (
        <section className="history" id="history">

            <div className="history__header">

                <p className="history__subtitle">
                    История университета
                </p>

                <h2 className="history__title">
                    Место, где идеи
                    превращаются в технологии
                </h2>

                <p className="history__text">
                    Московский Политехнический университет —
                    это пространство, где встречаются инженерия,
                    дизайн и современные технологии. Здесь создаются
                    проекты, объединяющие научный подход и творческое мышление.
                </p>

            </div>


            <div className="history__content">


                <div className="history__card">

                    <span>
                        1865
                    </span>

                    <h3>
                        Начало инженерного образования
                    </h3>

                    <p>
                        История университета связана с развитием
                        технического образования в России и подготовкой
                        специалистов для промышленности.
                    </p>

                </div>



                <div className="history__card">

                    <span>
                        Сегодня
                    </span>

                    <h3>
                        Университет будущего
                    </h3>

                    <p>
                        Московский Политех объединяет транспорт,
                        промышленный дизайн, цифровые технологии
                        и инженерные науки.
                    </p>

                </div>



                <div className="history__card history__card--accent">

                    <span>
                        LUCH
                    </span>

                    <h3>
                        Символ студенческого инженерного духа
                    </h3>

                    <p>
                        Кольцо создано студентами Московского Политеха
                        как визуальное отражение культуры университета:
                        от идеи и эскиза до 3D-модели и инженерных расчётов.
                    </p>

                </div>


            </div>


            <div className="history__quote">

                <p>
                    «Мы создаём не просто предметы —
                    мы создаём технологии и историю вокруг них»
                </p>

            </div>


        </section>
    );
}