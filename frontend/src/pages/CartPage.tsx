import Cart from "../components/Cart";


function CartPage() {

    return (

        <div className="min-h-screen bg-gray-950">
    
            <main className="px-6 py-10">

                <div className="mx-auto max-w-5xl">

                    <div className="mb-10">

                        <h1 className="text-4xl font-bold text-white">
                            Your Cart
                        </h1>

                        <p className="mt-2 text-gray-400">
                            Review the products you want to buy.
                        </p>

                    </div>


                    <Cart />

                </div>

            </main>

        </div>

    );

}


export default CartPage;