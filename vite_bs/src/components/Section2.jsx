import React from 'react'

function Section2() {
    return (
        <div>
            <section className='section'>
                <div className="containr">
                    <div className="row">
                        <div className="col-md-12">
                            <h2>Aventure</h2>
                            <div className="underline mx-auto"></div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-4">
                            <div class="card" style={{ width: "18rem" }} >
                                <img src="/img/hulk.png" alt="" />
                                <div class="card-body">
                                    <h5 class="card-title">Card title</h5>
                                    <div className="underline mx-auto"></div>
                                    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                    <a href="#" class="btn btn-primary">Go somewhere</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div class="card" style={{ width: "18rem" }} >
                                <img src="/img/ironman.png" alt="" />
                                <div class="card-body">
                                    <h5 class="card-title">Card title</h5>
                                    <div className="underline mx-auto"></div>
                                    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                    <a href="#" class="btn btn-primary">Go somewhere</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div class="card" style={{ width: "18rem" }}  >
                                <img src="/img/Spider-Man.png" alt="" />
                                <div class="card-body">
                                    <h5 class="card-title">Card title</h5>
                                    <div className="underline mx-auto"></div>
                                    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                    <a href="#" class="btn btn-primary">Go somewhere</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Section2
