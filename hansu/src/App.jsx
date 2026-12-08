
const App=()=> {
  return (
    <main>
      <nav className="w-auto h-10">
        <h1 className="text-left font-bold text-lg mt-4 ml-4">Hansu Construction Ltd</h1>
      </nav>
      <header className="w-screen h-screen mt-1">
        <div className="flex flex-nowrap justify-between">
          <div className="ml-10 mt-10">
            <h1 className="font-bold text-7xl text-left">Hanus</h1>
            <h1 className="font-bold text-7xl text-left">Construction Ltd</h1>
            <p className="font-semibold text-lg mt-5">Building modern and durable architecture, trusted by multiples countries.</p>
            <p className="font-semibold text-lg">Reach out, let's bring your idea to life.</p>
            <div className="flex flex-nowrap gap-4 mt-10">
              <button className="bg-blue-600 text-[#FAFAFA] py-1 px-6 rounded-xl">Email Us</button>
              <button className="border border-1 border-black py-1 px-6 rounded-xl">WhatsApp</button>
            </div>
            <div className="flex flex-nowrap gap-2 flex-row">
              <div className="bg-gray-200 w-6 h-3">30+ Construction Annually</div>
              <div className="bg-gray-200 w-6 h-3">30 Countries Globally</div>
              <div className="bg-gray-200 w-6 h-3">170+ Completed Constructions</div>
              <div className="bg-gray-200 w-6 h-3 rounded-lg ">62 Trusted Clients</div>
            </div>
          </div>
          <div className="mr-15">
            <div className="bg-gray-400 w-150 h-150 rounded-2xl"></div>
            <div className="bg-[#A3A3A3] rounded-lg content-center align-end text-justify h-30 -translate-y-20 translate-x-85 mr-15 w-70">
              <p className="font-semibold text-center text-sm mx-6">Hansu constructions ltd is always eatin ggarri with pap, now i wonder why sh is tap.</p>
            </div>
          </div>
        </div>
      </header>
      <section>
        <h1></h1>
        <p className="text-center"></p>
      </section>
      <section>
        <h1></h1>
        <p></p>
      </section>
      <footer></footer>
    </main>
  )
}
export default App;