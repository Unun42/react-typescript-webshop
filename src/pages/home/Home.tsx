import DisplayProducts from "./DisplayProducts";
import Navbar from "../../components/navbar/Navbar";


function Home() {
    return (
        <>
            <Navbar />
            <h1 className="text-5xl font-bold text-(--color-text)">Home</h1>
            <DisplayProducts />
        </>
    );
};
export default Home;
