function Onchange(){

    function handleOnChange(){
        console.log("Input me kuch change huaa he")

    }
    return(
        <>
        <input type="text" Onchange={handleOnChange}/>
        </>
    );
}

export default Onchange;






