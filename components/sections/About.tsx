import Button from "@/components/ui/Button";

export default function About() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-start">
        
        {/* Left text */}
        <div>
          
          <h2 className="text-4xl font-bold mt-2 text-[#121212] uppercase leading-[140%]">Welcome to 
            Sabar <span className="text-[#E54521]">Paint Coating</span>
          </h2>
        </div>

        {/* Right */}
        <div>
         <p className="mt-4 text-gray-600">
           Welcome to Sabar Paint Coating painter, your trusted partner for top-tier painting solutions. With years of industry expertise, we are committed to delivering extra painting services that exceed your expectations. Our skilled and dedicated team takes pride in transforming spaces into immaculate havens, ensuring painting and hygiene for your homes.
          </p>

          <Button className="mt-6">
            More About Us
          </Button>
        </div>

      </div>
    </section>
  );
}
