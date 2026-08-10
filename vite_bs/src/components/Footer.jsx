import React from 'react'

function Footer() {
    return (
        <div>
            <section className="section footer mt-3">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4">
                            <h6>Company Information</h6>
                            <hr />
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                        </div>
                        <div className="col-md-4">
                            <h6>Quick Links</h6>
                            <hr />
                            <p>Home</p>
                            <p>About</p>
                            <p>Contack</p>
                            <p>Service</p>
                        </div>
                        <div className="col-md-4">
                            <h6>Contact Infomation</h6>
                            <hr />
                            <div>
                                <p className='tetx-white mb-1'>#306, Bangkok bankapi, thailand</p>
                            </div>
                            <div>
                                <p className='tetx-white mb-1'>emil@gmail.com</p>
                            </div>
                            <div>
                                <p className="text-white mb-1">Phone +66 2 3754480</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Footer
