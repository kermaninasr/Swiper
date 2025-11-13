import DigikalaStyleSlider from "./digikala"
import Slider from "./Slider"
import Slider2 from "./Slider2"

function App() {

  return (
    <div className="flex flex-col gap-10">
      <div className="text-center text-red-500 font-bold p-5 text-5xl">Slider</div>
      <Slider/>
      <Slider2/>
    </div>
  )
}

export default App
