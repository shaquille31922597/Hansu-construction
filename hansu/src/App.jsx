
const App=()=> {
  return (
    <main>
      <header className="w-screen h-screen">
        <div className="mt-30">
        <h1 className="text-center text-4xl font-bold">Hansu</h1>
        <p className="text-center text-sm font-semibold ">We build the future</p>
        </div>
        <div className="flex flex-nowrap mt-30 gap-10 justify-center">
          <button className="py1 px-6 bg-blue-400">Reach out</button>
          <button className="py-1 px-6 bg-gray-400 rounded-3xl">Learn more</button>
        </div>
      </header>
      <section>
        <div>
          <h1 className="font-bold text-4xl text-center">Hansu</h1>
          <p className="font-semibold text-md text-center">We Build The Future</p>
          <p className="font-semibold text-sm text-center">Hansu is </p>
        </div>
      </section>
      
      <footer className="bg-black w-screen h-50 text-white">
        <div className="flex flex-nowrap gap-20 justify-around">
          <div>
            <h1 className="font-bold text-4xl">Services</h1>
            <p className="font-semibold text-sm"></p>
            <p className="font-semibold text-sm"></p>
            <p className="font-semibold text-sm"></p>
            <p className="font-semibold text-sm"></p>
          </div>
          <div>
            <h1 className="font-bold text-4xl">Address</h1>
            <p>Headquarters:</p>
            <p className="font-semibold text-sm"></p>
            <p className="font-semibold text-sm"></p>
            <p className="font-semibold text-sm"></p>
          </div>
          <div>
            <h1 className="font-bold text-4xl">Contact Us:</h1>
            <p className="font-semibold text-sm"></p>
            <p className="font-semibold text-sm "></p>
            <p className="font-semibold text-sm"></p>
            <p className="font-semibold text-sm"></p>
          </div>
        </div>
        <p>All Rights Reserved. 2026</p>
      </footer>
    </main>
  )
}
export default App;