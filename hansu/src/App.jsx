
const App=()=> {
  return (
    <main className="bg-[#FAFAFA]">
      <nav className="w-auto h-10">
        <h1 className="text-left font-bold text-lg mt-4 ml-4">Hansu Construction Ltd</h1>
      </nav>
      <header className="w-screen h-screen mt-1">
        <div className="flex flex-nowrap gap-15 justify-between">
          <div className="ml-10 mt-10">
            <h1 className="font-bold text-7xl text-left">Hanus</h1>
            <h1 className="font-bold text-7xl text-left">Construction Ltd</h1>
            <p className="font-semibold text-md mt-5">Building modern and durable architecture, trusted by multiples countries.</p>
            <p className="font-semibold text-md">Reach out, let's bring your idea to life.</p>
            <div className="flex flex-nowrap gap-4 mt-10">
              <button className="font-bold text-sm bg-blue-600 text-[#FAFAFA] py-1 px-6 rounded-xl">Email Us</button>
              <button className=" font-bold text-sm border border-1 border-black py-1 px-6 rounded-xl">WhatsApp</button>
            </div>
            <div className="flex flex-nowrap mt-40 gap-4 flex-row">
              <div className="bg-gray-300 border-1 border-b-4 text-lg font-bold w-45 h-22 content-center text-center rounded-xl">
                <p>30+</p>
                <p>Construction Annually</p>
                </div>
              <div className="bg-gray-300 border-1 border-b-4 text-lg font-bold w-45 h-22  content-center text-center rounded-xl">
                <p>30</p>
                <p>Working Countries Globally</p>
                </div>
              <div className="bg-gray-300 border-1 border-b-4 text-lg font-bold w-45 h-22 content-center text-center rounded-xl">
                <p>180+</p>
                <p>Completed Constructions</p>
                </div>
              <div className="bg-gray-300 border-1 border-b-4 text-lg font-bold w-45 h-22 content-center text-center rounded-xl">
                <p>62</p>
                <p>Trusted Clients Globally</p>
                </div>
            </div>
          </div>
          <div className="mr-15">
            <div className="bg-gray-400 w-150 h-150 rounded-2xl"></div>
            <div className="bg-gray-100 rounded-lg content-center border-1 border-b-4 align-end text-justify h-30 -translate-y-20 translate-x-85 mr-15 w-70">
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
      <footer className="w-screen h-50 bg-black">
        <h1 className="font-bold text-xl text-left text-[#FAFAFA]">Hansu Construction Ltd.</h1>
        <div className="flex flex-nowrap gap-15 justify-center">
          <h1 className="font-bold text-md text-[#FAFAFA]"></h1>
          <ul>
            <li className="font-semibold text-[#FAFAFA] text-sm"></li>
            <li className="font-semibold text-[#FAFAFA] text-sm"></li>
            <li className="font-semibold text-[#FAFAFA] text-sm"></li>
            <li className="font-semibold text-[#FAFAFA] text-sm"></li>
            <li className="font-semibold text-[#FAFAFA] text-sm"></li>
          </ul>
        </div>
        <div>
          <h1 className="font-bold text-md text-[#FAFAFA]"></h1>
          <ul>
            <li className="font-semibold text-[#FAFAFA] text-sm"></li>
            <li className="font-semibold text-[#FAFAFA] text-sm"></li>
            <li className="font-semibold text-[#FAFAFA] text-sm"></li>
            <li className="font-semibold text-[#FAFAFA] text-sm"></li>
            <li className="font-semibold text-[#FAFAFA] text-sm"></li>
          </ul>
        </div>
        <div className="flex flex-nowrap gap-2">
          <div className="w-15 h-15 bg-[#FAFAFA] rounded-4xl"></div>
          <div className="w-15 h-15 bg-[#FAFAFA] rounded-4xl"></div>
          <div className="w-15 h-15 bg-[#FAFAFA] rounded-4xl"></div>
          <div className="w-15 h-15 bg-[#FAFAFA] rounded-4xl"></div>
        </div>
        <p className="text-center text-white font-semibold text-sm">All Rights Reserved 2026.</p>
      </footer>
    </main>
  )
}
export default App;