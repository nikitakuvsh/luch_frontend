import './About.css';

import ringHand from '../../assets/images/hand.png';


export default function About(){

    return (

        <section className="about" id="about">


            <div className="about__content">


                <div className="about__text">


                    <p className="about__subtitle">
                        Студенческий проект
                    </p>


                    <h1 className="about__title">
                        Кольцо LUCH
                        <br/>
                        Московского Политеха
                    </h1>


                    <p className="about__description">
                        Инженерное украшение, созданное студентами
                        Московского Политехнического университета.
                        Проект объединил промышленный дизайн,
                        3D-моделирование и расчёт прочности конструкции.
                    </p>


                    <p className="about__description">
                        Серебряное кольцо 925 пробы стало символом
                        технического мышления и творческого подхода.
                        От первых эскизов до готовой цифровой модели —
                        каждый этап был выполнен студентами университета.
                    </p>


                    <a
                        href="#ring"
                        className="about__button"
                    >
                        Изучить модель
                    </a>


                </div>




                <div className="about__image-wrapper">

                    <img
                        src={ringHand}
                        alt="Кольцо LUCH на руке"
                        className="about__image"
                    />


                    <div className="about__badge">

                        <span>
                            925
                        </span>

                        Серебро

                    </div>


                </div>


            </div>


        </section>

    );

}