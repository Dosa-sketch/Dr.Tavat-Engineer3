import React, { useEffect } from 'react'
import AOS from 'aos'

function Content() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        })
    }, [])

    return (
        <div>
            <section>
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <h3>Natural And Persistence</h3>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container">
                    <div className="row">
                        <div
                            className="col-md-6"
                            data-aos="fade-right"
                        >
                            <img
                                className="img-content"
                                src="/img/nature1.jpg"
                                alt="Nature"
                            />
                        </div>

                        <div className="col-md-6 text-center m-auto">
                            <h3>Natural</h3>
                            <p>
                                Lorem ipsum dolor sit amet consectetur
                                adipisicing elit. Doloremque saepe molestias
                                dolorum rerum corporis cupiditate dignissimos
                                consequatur in corrupti doloribus repudiandae,
                                explicabo eos, reprehenderit beatae reiciendis
                                ratione asperiores dolorem? Dolorum.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 text-center m-auto">
                            <h3>Persistence</h3>
                            <p>
                                Lorem ipsum dolor sit amet consectetur
                                adipisicing elit. Nostrum accusamus sunt
                                maxime alias deleniti quasi tempore iure. Id
                                debitis quas distinctio, placeat dolorem
                                inventore facere sit consequatur, blanditiis,
                                natus quis?
                            </p>
                        </div>

                        <div
                            className="col-md-6"
                            data-aos="fade-left"
                        >
                            <img
                                className="img-content"
                                src="/img/nature2.jpg"
                                alt="Nature"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Content