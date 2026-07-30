import './Specifications.css';

import displacementImage from '../../assets/images/displacement.png';
import misesImage from '../../assets/images/mises.png';


export default function Specifications() {
    return (
        <section className="specifications" id="specifications">


            <div className="specifications__header">

                <p className="specifications__subtitle">
                    Инженерный анализ
                </p>


                <h2 className="specifications__title">
                    Проверка прочности конструкции
                </h2>


                <p className="specifications__text">
                    После завершения разработки 3D-модели кольца «LUCH»
                    была выполнена инженерная проверка конструкции методом
                    конечных элементов в системе ANSYS.
                </p>


                <p className="specifications__text">
                    Цифровая модель изделия была подготовлена в масштабе
                    миллиметров. Расчёт позволил определить максимальные
                    перемещения элементов конструкции и распределение
                    эквивалентных напряжений по Мизесу при воздействии
                    расчётной нагрузки.
                </p>


                <div className="specifications__stats">

                    <div className="specifications__stat">

                        <span>
                            Максимальное перемещение
                        </span>

                        <strong>
                            0,006708 мм
                        </strong>

                    </div>


                    <div className="specifications__stat">

                        <span>
                            Максимальное напряжение
                        </span>

                        <strong>
                            23,2585 МПа
                        </strong>

                    </div>

                </div>

            </div>



            <div className="specifications__results">


                <article className="specifications__item">


                    <div className="specifications__image-wrapper">

                        <img
                            src={displacementImage}
                            alt="Расчёт максимальных перемещений кольца"
                            className="specifications__image"
                        />

                    </div>


                    <h3 className="specifications__name">
                        Расчёт максимальных перемещений
                    </h3>


                    <p className="specifications__description">
                        Анализ деформаций показывает величину изменения
                        геометрии изделия под нагрузкой. Максимальное
                        перемещение составило 0,006708 мм, что подтверждает
                        высокую жёсткость конструкции и сохранение исходной
                        формы кольца.
                    </p>


                </article>



                <article className="specifications__item">


                    <div className="specifications__image-wrapper">

                        <img
                            src={misesImage}
                            alt="Расчёт напряжений по Мизесу"
                            className="specifications__image"
                        />

                    </div>


                    <h3 className="specifications__name">
                        Расчёт максимальных напряжений по Мизесу
                    </h3>


                    <p className="specifications__description">
                        Распределение эквивалентных напряжений позволяет
                        определить наиболее нагруженные участки конструкции.
                        Максимальное значение напряжения составило
                        23,2585 МПа, что является допустимым значением для
                        серебра 925 пробы и подтверждает надёжность изделия.
                    </p>


                </article>


            </div>


        </section>
    );
}