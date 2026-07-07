
export default function IconBox()
{
    return (
        <>
            <div className="icon_boxes">
                <div className="container">
                    <div className="row">
                        <div className="col">
                            <div className="elements_title">Icon Boxes</div>
                        </div>
                    </div>

                    <div className="row icon_boxes_container">

                        <div className="col-lg-4 icon_box text-left d-flex flex-column align-items-start justify-content-start">
                            <div className="icon_container d-flex flex-column justify-content-end">
                                <img src="images/earth-globe.svg" alt="" />
                            </div>
                            <h3>Online Courses</h3>
                            <p>In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
                        </div>

                        <div className="col-lg-4 icon_box text-left d-flex flex-column align-items-start justify-content-start">
                            <div className="icon_container d-flex flex-column justify-content-end">
                                <img src="images/exam.svg" alt="" />
                            </div>
                            <h3>Indoor Courses</h3>
                            <p>In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
                        </div>

                        <div className="col-lg-4 icon_box text-left d-flex flex-column align-items-start justify-content-start">
                            <div className="icon_container d-flex flex-column justify-content-end">
                                <img src="images/books.svg" alt="" />
                            </div>
                            <h3>Amazing Library</h3>
                            <p>In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
                        </div>

                    </div>

                </div>
		    </div>
        </>
    );
}