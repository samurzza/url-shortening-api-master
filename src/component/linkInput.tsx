export default function LinkIput(){
    return(
        <>
            <div className="divFoSearch">
                <div className="continarInput">
                    <input type="search" name="sss" placeholder="add link heer" id="" />
                    <button>shorten it!</button>
                </div>

                <div className="shortLinks">
                    <div className="short">
                        <div className="link">
                            <p>https://bookingar.com</p>
                            <p>https://bookar.com</p>
                        </div>
                        <button>Copy Link</button>
                    </div>
                    <div className="short">
                        <div className="link">
                            <p>https://bookingar.com</p>
                            <p>https://bookar.com</p>
                        </div>
                        <button>Copy Link</button>
                    </div>
                    <div className="short">
                        <div className="link">
                            <p>https://bookingar.com</p>
                            <p>https://bookar.com</p>
                        </div>
                        <button>Copy Link</button>
                    </div>
                </div>
            </div>
        </>
    )
}