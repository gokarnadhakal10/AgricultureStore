
import hero from '../assets/productHero.jpg'

function Products() {
  return (
    <div>
      <section
        className="relative min-h-150 w-full flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${hero})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70"></div>
      
        {/* Hero content */}
        <div className="relative z-10 max-w-3xl px-6 text-center text-white">
      
          <h1 className="mb-6 text-4xl font-bold md:text-6xl">
            Fresh from Our Farms, Healthy for Your Family
          </h1>
      
          <p className="mb-8 text-lg leading-relaxed md:text-xl">
            Get fresh fruits, vegetables, and quality agricultural products
            directly from farmers near you. Shop according to your needs,
            support local farmers, and enjoy healthier living with fresh,
            farm-grown produce.
          </p>
      
          <div className="flex flex-wrap justify-center gap-4">
            <button className="rounded-lg bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-green-700">
              Shop Fresh Produce
            </button>
      
            <button className="rounded-lg border-2 border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-green-800">
              Sell Your Products
            </button>
          </div>
      
        </div>
      </section>



      
    </div>
  );
}

export default Products;