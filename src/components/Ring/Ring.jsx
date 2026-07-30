import './Ring.css';
import STLViewer from '../STLViewer/STLViewer';

export default function Ring() {
    return (
        <section className="ring" id="ring">

            <div className="ring__header">

                <p className="ring__subtitle">
                    Основа кольца
                </p>

                <h2 className="ring__title">
                    LUCH — инженерия,
                    превращённая в украшение
                </h2>

                <p className="ring__description">
                    Кольцо «LUCH» разработано как символ технологического
                    наследия Московского Политеха. Концепция изделия основана
                    на образе луча, оптических приборов и элементов сложных
                    механизмов.
                </p>

                <p className="ring__description">
                    Верхняя часть кольца формирует композицию из металлических
                    лучей, направленных к центральному отверстию. Такое решение
                    объединяет эстетику инженерных конструкций и ювелирную
                    пластику, создавая узнаваемый промышленный образ.
                </p>

            </div>


            <div className="ring__concept">

                <div className="ring__concept-item">

                    <h3>
                        Конструкция
                    </h3>

                    <p>
                        Основа изделия выполнена в виде цельного корпуса
                        с эргономичной сужающейся шинкой. Форма учитывает
                        анатомию пальца, обеспечивая комфортную посадку
                        и стабильное положение кольца.
                    </p>

                </div>


                <div className="ring__concept-item">

                    <h3>
                        Материал
                    </h3>

                    <p>
                        В качестве основного материала выбрано серебро
                        925 пробы. Сплав сочетает технологичность,
                        долговечность и высокие эстетические качества,
                        позволяя реализовать сложную геометрию изделия.
                    </p>

                </div>


                <div className="ring__concept-item">

                    <h3>
                        Ювелирные элементы
                    </h3>

                    <p>
                        Центральным акцентом является асимметричный камень
                        диаметром 2 мм. Дополнительные вставки диаметром
                        1 мм подчёркивают направление лучей и создают
                        визуальную глубину конструкции.
                    </p>

                </div>

            </div>


            <div className="ring__grid">

                <div className="ring__card">
                    <span className="ring__label">
                        Материал
                    </span>

                    <span className="ring__value">
                        Ag 925
                    </span>
                </div>


                <div className="ring__card">
                    <span className="ring__label">
                        Масса изделия
                    </span>

                    <span className="ring__value">
                        3,12 г
                    </span>
                </div>


                <div className="ring__card">
                    <span className="ring__label">
                        Объём
                    </span>

                    <span className="ring__value">
                        0,3 см³
                    </span>
                </div>


                <div className="ring__card">
                    <span className="ring__label">
                        Внутренний диаметр
                    </span>

                    <span className="ring__value">
                        16 мм
                    </span>
                </div>


                <div className="ring__card">
                    <span className="ring__label">
                        Сечение шинки
                    </span>

                    <span className="ring__value">
                        2 мм
                    </span>
                </div>


                <div className="ring__card">
                    <span className="ring__label">
                        Центральный камень
                    </span>

                    <span className="ring__value">
                        2 мм
                    </span>
                </div>


                <div className="ring__card">
                    <span className="ring__label">
                        Дополнительные камни
                    </span>

                    <span className="ring__value">
                        1 мм
                    </span>
                </div>

            </div>


            <div className="ring__viewer">
                <STLViewer />
            </div>


        </section>
    );
}