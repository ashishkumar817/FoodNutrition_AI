function Stats() {

    const stats = [

        { value: "101+", label: "Food Categories" },

        { value: "95%", label: "Model Accuracy" },

        { value: "<2 sec", label: "Prediction Time" },

        { value: "24/7", label: "Availability" }

    ];

    return (

        <section className="py-20 bg-blue-600">

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid md:grid-cols-4 gap-10 text-center">

                    {stats.map((item, index)=>(

                        <div key={index}>

                            <h2 className="text-5xl font-bold text-white">

                                {item.value}

                            </h2>

                            <p className="text-blue-100 mt-3 text-lg">

                                {item.label}

                            </p>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}

export default Stats;