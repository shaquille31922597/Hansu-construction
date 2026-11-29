import industrialFacility from './assets/industrialFacility.webp'
import officeComplex from './assets/officeComplex.webp'
import projectManager from './assets/projectManager.webp'
import realEstate from './assets/realEstate.webp'
import teamLeaders from './assets/teamLeaders.webp'
import reliableMachines from './assets/reliableMachines.webp'
import residentialBuilding from './assets/residentialBuilding.webp'
import shoppingComplex from './assets/shoppingComplex.webp'
import completedBuilding from './assets/completedBuilding.webp'
import goodMaterials from './assets/goodMaterials.webp'
import wallpaper from './assets/wallpaper.webp'

const App=()=> (
  <main>
    <heading>
      <div style={{ backgroundImage: `url(${wallpaper})` }} className="h-screen bg-cover bg-center bg-no-repeat">
        <p className="py-2 px-4 pl-2 text-white font-bold text-right">HANSU Constructions Ltd</p>
        <h3 className="font-bold text-9xl font-openSans pl-3 font-bold text-left mt-10 text-white">HANSU</h3>
        <p className="text-left pl-5 font-bold text-sm text-white">WE BUILD THE FUTURE.</p>
      </div>
    </heading>
     <section className="py-30">
      <div className=" flex flex-wrap gap-2 justify-center gap-2" my-10>
        <div className="w-60 h-25 border-1 border-b-4 bg-yellow-200 rounded-xl">
          <h3 className="text-4xl font-bold pt-2 justify-self-center">9+</h3>
          <p className="font-openSans text-lg justify-self-center">Years of Experience</p>
        </div>
        <div className="w-50 h-25 border-1 border-b-4 bg-yellow-200 rounded-xl">
          <h3 className="text-4xl font-bold pt-2 justify-self-center ">70</h3>
          <p className="font-openSans text-lg justify-self-center">Projects Completed</p>
        </div>
        <div className="w-50 h-25 border-1 border-b-4 bg-yellow-200 rounded-xl">
          <h3 className="text-4xl font-bold pt-2 justify-self-center">62</h3>
          <p className="font-openSans text-lg justify-self-center">Satisified Clients</p>
        </div>
        <div className="w-50 h-25 border-1 border-b-4 bg-yellow-200 rounded-xl">
          <h3 className="text-4xl pt-2 justify-self-center font-bold">16</h3>
          <p className="font-openSans justify-self-center text-lg">Construction Teams</p>
        </div>
      </div>
    </section>
    <section>
      <div>
        <h1 className="mt-5 text-5xl font-bold text-center">Hansu</h1>
        <h1 className="text-5xl font-bold text-center">The Reliable Leading Construction Group</h1>
        <p className="font-openSans font-bold opacity-60 my-5 text-center text-lg mx-80">
          Hansu is leading the construction industry to the future.
          Through innovative designs, reliable structure,
          Hansu Constructions Limited have been trusted
          in handling the construction of a number of
          renowned architectural development globally.
        </p>
      </div>
    </section>
    <div className="mx-auto">
      <div className="flex flex-wrap mb-5 justify-center gap-2 my-10">
        <div className="bg-gray-200 border-1 border-b-4 place-content-end border-black w-50 h-85 rounded-2xl">
          <img src={shoppingComplex} className="rounded-t-2xl h-58 w-50" />
          <h4 className="text-4xl font-bold border-t-1 text-center">Shopping Complex</h4>
          <p className="font-openSans opacity-60 font-bold text-center">Dubai, UAE</p>
        </div>
        <div className="bg-gray-200 border-1 border-b-4 border-black place-content-end w-50 h-85 rounded-2xl">
          <img src={residentialBuilding} alt={<img src={realEstate} />} className="rounded-t-2xl h-58 w-50" />
          <h4 className="text-4xl font-bold border-t-1 text-center">Residential Building</h4>
          <p className="font-openSans opacity-60 font-bold text-center">Port Harcourt, Nigeria</p>
        </div>
        <div className="bg-gray-200 border-1 border-b-4 border-black place-content-end w-50 h-85 rounded-2xl">
          <img src={officeComplex} className="rounded-t-2xl h-58 w-50" />
          <h4 className="text-4xl font-bold border-t-1 text-center">Office Complex</h4>
          <p className="font-openSans opacity-60 font-bold text-center">Lagos, Nigeria</p>
        </div>
        <div className="bg-gray-200 border-1 border-b-4 border-black place-content-end w-50 h-85 rounded-2xl">
          <img src={industrialFacility} className="rounded-t-2xl h-58 w-50" />
          <h4 className="text-4xl font-bold border-t-1 text-center">Industrial Facility</h4>
          <p className="font-openSans opacity-60 font-bold text-center">Sharjah, UAE</p>
        </div>
        <div className="bg-gray-200 border-1 border-b-4 border-black place-content-end w-50 h-85 rounded-2xl">
          <img src={realEstate} className="rounded-t-2xl h-58 w-50" />
          <h4 className="text-4xl font-bold border-t-1 text-center">Real</h4>
          <h3 className="text-4xl font-bold text-center">Estate</h3>
          <p className="font-openSans opacity-60 font-bold text-center">Dubai, UAE</p>
        </div>
      </div>
    </div>
    <section>
      <h2 className="text-5xl text-center font-bold my-5">We Build More Than Structures</h2>
      <p className="font-openSans mx-80 my-5 text-lg text-center">At Hansu Constructions Ltd, we are committed to delivering reliable and quality construction solution
        that transforms ideas into functional, durable, and beautiful spaces. From residential buildings to commercial developments, we combine skilled professional engineers,
        high quality materials, durable construction techniques, and reliable project management to deliver
        projects to meet your expectations.
      </p>
    </section>
    <div className="flex flex-wrap justify-center gap-2 my-10">
      <div className="bg-gray-200 border-1 border-b-4 border-black w-50 h-80 rounded-2xl">
        <img src={teamLeaders} className="rounded-t-2xl h-53 w-50" />
        <h4 className="text-4xl border-t-1 font-bold text-center">Team</h4>
        <h4 className="text-4xl font-bold text-center">Leaders</h4>
        <p className="font-openSans ml-1 font-bold text-center">Best Of The Best</p>
      </div>
      <div className="bg-gray-200 border-1 border-b-4 border-black w-50 h-80 rounded-2xl">
        <img src={projectManager} className="rounded-t-2xl h-53 w-50" />
        <h4 className="text-4xl border-t-1 font-bold text-center">Project Manager</h4>
        <p className="font-openSans pl-1 font-bold text-center">Team 1</p>
      </div>
      <div className="bg-gray-200 border-1 border-b-4 border-black w-50 h-80 rounded-2xl">
        <img src={goodMaterials} className="rounded-t-2xl h-53 w-50" />
        <h4 className="text-4xl border-t-1 font-bold text-center">Good Materials</h4>
        <p className="font-openSans pl-1 font-bold text-center">Innovative Resources</p>
      </div>
      <div className="bg-gray-200 border-1 border-b-4 border-black w-50 h-80 rounded-2xl">
        <img src={reliableMachines} className="rounded-t-2xl h-53 w-50" />
        <h4 className="text-4xl border-t-1 font-bold text-center">Reliable Machines</h4>
        <p className="font-openSans pl-1 font-bold text-center">Modern Equipments</p>
      </div>
      <div className="bg-gray-200 border-1 border-b-4 border-black w-50 h-80 rounded-2xl">
        <img src={completedBuilding} className="rounded-t-2xl h-53 w-50" />
        <h4 className="text-4xl border-t-1 font-bold text-center">Completed building</h4>
        <p className="font-openSans font-bold text-center">1 Out Of 70</p>
      </div>
    </div>
    <section>
      <h2 className="font-bold text-5xl text-center my-5">What We Do</h2>
      <div className="flex flex-wrap flex-columns-2 place-content-center gap-3">
        <div className="h-45 w-80 border-2 rounded-xl border-b-4 my-3 bg-yellow-200">
          <h1 className="font-bold text-center mb-1 border-b-2 text-4xl">Building Construction</h1>
          <p className="font-openSans font-bold pl-1">Complete construction services for residential, commercial, and industrial buildings.</p>
        </div>
        <div className="h-45 w-80 border-2 rounded-xl border-b-4 my-3 bg-yellow-200">
          <h2 className="font-bold text-center mb-1 border-b-2 text-4xl">Renovation and Remodelling</h2>
          <p className="font-openSans font-bold pl-1">Our Interior Designers at Hansu are the best of the best, we transform existing spaces to beautiful concepts.</p>
        </div>
        <div className="h-45 w-80 border-2 rounded-xl border-b-4 my-3 bg-yellow-200">
          <h2 className="font-bold text-center text-4xl">Civil</h2>
          <h2 className="font-bold text-center mb-1 border-b-2 text-4xl">Engineering</h2>
          <p className="font-openSans font-bold pl-1">We handle professional construction solutions on infrastructure, drainage, and more related projects.</p>
        </div>
        <div className="h-45 w-80 border-2 rounded-xl border-b-4 my-3 bg-yellow-200">
          <h2 className="font-bold text-center text-wrap mb-1 border-b-2 text-4xl">Architectural Design</h2>
          <p className="font-openSans font-bold pl-1">Modern architectural planning designed for your needs, budget and project requirements.</p>
        </div>
        <div className="h-45 w-80 border-2 rounded-xl border-b-4 my-3 bg-yellow-200">
          <h2 className="font-bold text-center mb-1 border-b-2 text-4xl">Project Management</h2>
          <p className="font-openSans font-bold mx-2">With our reliable engineers, we handle construction activities, resources, schedules with quality control to keep.</p>
        </div>
        <div className="h-45 w-80 border-2 rounded-xl border-b-4 my-3 bg-yellow-200">
          <h2 className="font-bold text-center pt-1 text-4xl">Interior</h2>
          <h2 className="font-bold text-center pb-1 border-b-2 text-4xl">Designing</h2>
          <p className="font-openSans font-bold pl-1">Our professional interior designers offer finishig solutions that give your property
            a refined and appealing appearance.
          </p>
        </div>
      </div>
    </section>
    <section>
      <h2 className="font-bold text-5xl text-center my-5">Why Choose Hansu?</h2>
      <p className="font-openSans mx-80 my-5 text-lg font-bold opacity-60 text-center">We value our customer's choice and trust, knowing fully well that construction is a major investment, we at Hansu Constructions Ltd
        focus on delivering quality workmanship, durable infrastructures, transparent communication, and reliable time management.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <div className="h-35 w-80 border-2 rounded-xl border-b-4 my-3 bg-gray-200">
          <h2 className="font-bold text-center mb-1 border-b-2 text-4xl">Quality Workmanship</h2>
          <p className="font-openSans font-bold text-center">We maintain high standards throughout every stage of construction.</p>
        </div>
        <div className="h-35 w-80 border-2 rounded-xl border-b-4 my-3 bg-gray-200">
          <h2 className="font-bold text-center text-4xl">Experienced</h2>
          <h2 className="font-bold text-center mb-1 border-b-2 text-4xl">Team</h2>
          <p className="font-openSans font-bold text-center">Our projects are handled by skilled engineers with years of experience.</p>
        </div>
        <div className="h-35 w-80 border-2 rounded-xl border-b-4 my-3 bg-gray-200">
          <h2 className="font-bold text-center text-4xl">Safety</h2>
          <h2 className="font-bold text-center mb-1 border-b-2 text-4xl">First</h2>
          <p className="font-openSans font-bold text-center">We prioritize safe working practices for our workers, clients and project sites.</p>
        </div>
        <div className="h-35 w-80 border-2 rounded-xl border-b-4 my-3 bg-gray-200">
          <h2 className="font-bold text-center text-4xl">Reliable</h2>
          <h2 className="font-bold text-center mb-1 border-b-2 text-4xl">Delivery</h2>
          <p className="font-openSans font-bold text-center">We manage time, resources, and project materials to achieve efficient delivery</p>
        </div>
      </div>
    </section>
    <section>
      <h3 className="font-bold text-5xl text-center my-5">Ready To Start Your Next Project?</h3>
      <p className="font-openSans mx-80 my-5 text-lg font-bold opacity-60 text-center">
        Whether you're planning a new building, renovation, commercial development, or construction project,
        our team at Hansu are ready to help you turn your plans into reality.
      </p>
      <p className="mx-10 my-5 text-3xl text-center font-bold">Let Us Build Something Great Together.</p>
      <h2 className="font-openSans text-center mb-5 font-bold opacity-60 text-xl">At Hansu, we build your future.</h2>
    </section>
    <footer className="h-auto w-auto pt-5 bg-black">
      <div className="justify-around gap-10 flex">
        <div>
          <h4 className="font-openSans font-bold opacity-90 text-white text-lg">Services</h4>
          <p className="font-openSans font-bold opacity-90 text-white">Building Construction</p>
          <p className="font-openSans font-bold opacity-90 text-white">Renovaton</p>
          <p className="font-openSans font-bold opacity-90 text-white">Civil Engineering</p>
          <p className="font-openSans font-bold opacity-90 text-white">Architectural Design</p>
          <p className="font-openSans font-bold opacity-90 text-white">Project Management</p>
          <p className="font-openSans font-bold opacity-90 text-white">Interior Design</p>
        </div>
        <div className="">
          <h4 className="font-openSans font-bold opacity-90 text-white">CONTACT</h4>
          <a href="sms:2347084361164" className="font-openSans font-bold opacity-90 text-white"></a>
          <a href="mailto:shaquilleokah@gmail.com" target="_blank" className="font-openSans font-bold opacity-90 text-white">Email: shaquilleokah@gmail.com</a>
          <p className="font-openSans font-bold opacity-90 text-white">Address: New York, United States</p>
        </div>
        <div className="">
          <h4 className="font-openSans font-bold opacity-90 text-white">SOCIAL MEDIA</h4>
          <p className="font-openSans font-bold opacity-90 text-white">Instagram</p>
          <a href="https://www.linkedin.com/in/shaquille-o%E2%80%99neal-b99740386" target="_blank" className="font-openSans font-bold opacity-90 text-white">LinkedIn</a>
          <p className="font-openSans font-bold opacity-90 text-white">Facebook</p>
        </div>
          <a href="https://wa.me2347084361164" target="_blank" className="font-openSans font-bold opacity-90 text-white">WhatsaApp</a>
      </div>
      <p className="font-openSans font-bold opacity-90 text-white pb-4 text-center">2026 Hansu Constructions Ltd. All Rights Reserved.</p>
    </footer>
  </main>
)

export default App;
