import {
  Sun,
  SunDim,
  LayoutGrid,
  Search,
  Mic,
  Moon,
  SkipBack,
  Play,
  SkipForward,
  VolumeX,
  Volume1,
  Volume2,
  Rewind,
  ForwardIcon,
  FastForwardIcon,
  WholeWordIcon,
  Globe,
  CornerDownLeft,
  CornerUpLeft,
  Option,
  Command,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ChevronLeft,
  ChevronRight
} from "lucide-react";




export default function Home() {
  return (
    <div>

      <div className="bg-[#27272a] w-165 h-70.5 rounded-xl ">
         <div className="p-2 flex flex-col gap-1">
          <div id="function-key" className="flex gap-1">
            <div className="h-10 w-17 bg-[#0a090d] rounded-lg border-t-2 border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex justify-start items-end ">
              <p className="text-white text-[8px] p-2 ">
                esc
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <p className=" text-white text-[8px] p-4  flex flex-col justify-center items-center gap-1 ">
              <SunDim className="text-white " size={10}   />
                <span>F1</span>
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center">
              <p className=" text-white  p-4 text-[8px] flex flex-col justify-center items-center gap-1 ">
              <Sun className="text-white " size={10}   />
                <span>F2</span>
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 border-l-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center">
              <p className=" text-white text-[8px] flex flex-col justify-center items-center gap-1 p-4 ">
              <LayoutGrid className="text-white " size={10}   />
                <span>F3</span>
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center ">
              <p className=" text-white text-[8px] flex flex-col justify-center items-center gap-1 p-4 ">
              <Search className="text-white " size={10}   />
                F4
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center">
              <p className=" text-white text-[8px] flex flex-col justify-center items-center gap-1 p-4 ">
              <Mic className="text-white " size={10}   />
                F5
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center">
              <p className=" text-white text-[8px] flex flex-col justify-center items-center gap-1 p-4 ">
              <Moon className="text-white " size={10}   />
                F6
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center">
              <p className=" text-white text-[8px] flex flex-col justify-center items-center gap-1 p-4 ">
              <Rewind className="text-white " size={10}   />
                F7
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center">
              <p className=" text-white text-[8px] flex flex-col justify-center items-center gap-1 p-4 ">
              <SkipForward className="text-white " size={10}   />
                F8
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2  border-r-2 hover:border-r-0  border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center ">
              <p className=" text-white text-[8px] flex flex-col justify-center items-center gap-1 p-4 ">
              <FastForwardIcon className="text-white " size={10}   />
                F9
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2  border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center">
              <p className=" text-white text-[8px] flex flex-col justify-center items-center gap-1 p-4 ">
              <VolumeX className="text-white " size={10}   />
                F10
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center">
              <p className=" text-white text-[8px] flex flex-col justify-center items-center gap-1 p-4 ">
              <Volume1 className="text-white " size={10}   />
                F11
              </p>
            </div>
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center">
              <p className=" text-white text-[8px] flex flex-col justify-center items-center gap-1 p-4 ">
              <Volume2 className="text-white " size={10}   />
                F12
              </p>
            </div>
            
            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex flex-col justify-center items-center ">

              <div className="bg-[#000000] w-5 h-5 rounded-full border-t-2 border-b-2 border-[#171717] "></div>

            </div>
          </div>

          <div id="numbers" className="flex gap-1">

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>~</span>
                <span>`</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>!</span>
                <span>1</span>
              </div>
            </div>

             <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>@</span>
                <span>2</span>
              </div>
            </div>

             <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>#</span>
                <span>3</span>
              </div>
            </div>

             <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>$</span>
                <span>4</span>
              </div>
            </div>

             <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>%</span>
                <span>5</span>
              </div>
            </div>

             <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>^</span>
                <span>6</span>
              </div>
            </div>

             <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>&</span>
                <span>7</span>
              </div>
            </div>
             <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>*</span>
                <span>8</span>
              </div>
            </div>

             <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>(</span>
                <span>9</span>
              </div>
            </div>

             <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>)</span>
                <span>0</span>
              </div>
            </div>

             <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center gap-0.5 ">
                <span>__</span>
                <span>-</span>
              </div>
            </div>

             <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center  ">
                <span>+</span>
                <span>=</span>
              </div>
            </div>

            <div className="h-10 w-17 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-t-2 hover:border-l-2 hover:border-b-0 hover:border-r-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex justify-end items-end ">
              <p className="text-white text-[8px] p-2 ">
                delete
              </p>
            </div>

          </div>

          <div id="qwerty" className="flex gap-1">

             <div className="h-10 w-17 bg-[#0a090d] rounded-lg border-b-2 border-l-2 hover:border-t-2  hover:border-b-0 hover:border-r-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex justify-start items-end ">
              <p className="text-white text-[8px] p-2 ">
                tab
              </p>
            </div>
              <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>Q</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>W</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>E</span>
              </div>
            </div>


            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>R</span>
              </div>
            </div>


            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>T</span>
              </div>
            </div>


            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>Y</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>U</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>I</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>O</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>P</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>
                  {`${"{"}`} 
                </span>
                <span>[</span>
              </div>
            </div>


            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>
                  {`${"}"}`} 
                </span>
                <span>]</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-b-2 border-r-2 hover:border-r-0 hover:border-l-2  hover:border-t-2 hover:border-b-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>|</span>
                <span>\</span>
              </div>
            </div>


          </div>
          
          <div id="asd" className="flex gap-1">

            <div className="h-10 w-19 bg-[#0a090d] rounded-lg border-b-2 border-t-2 border-l-2  hover:border-b-0 hover:border-r-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex justify-start items-end ">
              <p className="text-white text-[8px] p-2 ">
                caps lock
              </p>
            </div>


            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>A</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>S</span>
              </div>
            </div>


            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>D</span>
              </div>
            </div>


            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>F</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>G</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>H</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>J</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>K</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>L</span>
              </div>
            </div>


            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>:</span>
                <span>;</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>"</span>
                <span>'</span>
              </div>
            </div>


            <div className="h-10 w-19 bg-[#0a090d] rounded-lg border-b-2 border-t-2 border-l-2  hover:border-b-0 hover:border-r-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex justify-end items-end ">
              <p className="text-white text-[8px] p-2 ">
                return
              </p>
            </div>

            

          </div>

          <div id="zxc" className="flex gap-1">

            <div className="h-10 w-25 bg-[#0a090d] rounded-lg border-t-2 border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex justify-start items-end ">
              <p className="text-white text-[8px] p-2 ">
                shift
              </p>
            </div>


            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>Z</span>
              </div>
            </div>


            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>X</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>C</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>V</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>B</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>N</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>M</span>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>{`${"<"}`}</span>
                <span>,</span>
              </div>
            </div>

              <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>{`${">"}`}</span>
                <span>.</span>
              </div>
            </div>

              <div className="h-10 w-10 bg-[#0a090d] rounded-lg border-t-2 border-r-2 hover:border-r-0  hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex flex-col justify-center items-center  ">
              <div className=" text-white text-[10px] p-4 flex flex-col justify-center items-center ">
                <span>?</span>
                <span>/</span>
              </div>
            </div>

             <div className="h-10 w-25 bg-[#0a090d] rounded-lg border-t-2 border-r-2 border-l-2 hover:border-r-0  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all hover:shadow-none flex justify-end items-end ">
              <p className="text-white text-[8px] p-2 ">
                shift
              </p>
            </div>

          </div>

          <div id="controls" className="flex gap-1">
                

            <div className="h-10 w-10 bg-[#0a090d] rounded-md border-b-3 border-l-2 hover:border-r-0  hover:border-t-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex justify-center items-center  ">
              <div className=" text-white text-[10px]  flex relative   p-4 gap-1 justify-end items-center ">
                <span className="absolute top-0 right-0 mr-1">fn</span>
                <Globe size={10} className="absolute ml-1 mb-1   bottom-0 left-0 "/>
              </div>
            </div>

            <div className="h-10 w-10 bg-[#0a090d] rounded-md border-b-3 border-r-2 hover:border-r-0  hover:border-t-2 hover:border-l-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex justify-center items-center  ">
              <div className=" text-white text-[8px]  flex relative   p-4 gap-1 justify-end items-center ">
                <ChevronUp size={10} className="absolute ml-1  mt-0.5   top-0 right-0 " />
                <span className="absolute ml-1 inset-x-0 bottom-0  mr-1" >control</span>
              </div>
            </div>

              
              <div className="h-10 w-10 bg-[#0a090d] rounded-md border-b-3 border-r-2 hover:border-r-0  hover:border-t-2 hover:border-l-2    border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex justify-center items-center  ">
              <div className=" text-white text-[8px]  flex relative   p-4 gap-1 justify-end items-center ">
                <Option size={10} className="absolute mr-1 mt-1   top-0 right-0 " />
                <span className="absolute ml-1 inset-x-0 bottom-0  mr-1" >option</span>
              </div>
            </div>

          <div className="h-10 w-14 bg-[#0a090d] rounded-md border-b-3 border-l-2 border-r-2 hover:border-r-0  hover:border-t-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex justify-center items-center  ">
              <div className=" text-white text-[8px]  flex relative   p-4 gap-1 justify-end items-center ">
                <Command size={8} className="absolute ml-1  mt-0.5   top-0 right-0 " />
                <span className="absolute right-0 bottom-0   " >command</span>
              </div>
            </div>

          <div className="h-10 w-56 bg-[#0a090d] rounded-md border-b-3 border-l-2 hover:border-r-0  hover:border-t-2  border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex justify-center items-center  ">
              
            </div>

            <div className="h-10 w-14 bg-[#0a090d] rounded-md border-b-3 border-r-2 hover:border-r-0  hover:border-t-2 hover:border-l-2    border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex justify-center items-center  ">
              <div className=" text-white text-[8px]  flex relative   p-4 gap-1 justify-end items-center ">
                <Command size={8} className="absolute top-0 left-0 mt-0.5 " />
                <span className="absolute right-0 bottom-0   " >command</span>
              </div>
            </div>


            <div className="h-10 w-10 bg-[#0a090d] rounded-md border-b-3 border-r-2 hover:border-r-0  hover:border-t-2 hover:border-l-2    border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex justify-center items-center  ">
              <div className=" text-white text-[8px]  flex relative   p-4 gap-1 justify-end items-center ">
                <Option size={10} className="absolute m-1 mt-1   top-0 left-0 " />
                <span className="absolute ml-1 inset-x-0 bottom-0  mr-1" >option</span>
              </div>
            </div>

          
            <div className="flex flex-col gap-0.5">
              <div className="w-33  flex justify-center ">

            <div className="   h-5 w-10 bg-[#0a090d] rounded-md  border-t-2 border-r-2 hover:border-r-0 hover:border-l-2   border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex justify-center items-center  ">
                <div className=" text-white text-[8px]  flex relative   p-4 gap-1 justify-end items-center ">
                <ChevronUp size={10} className="" />
              </div>
            </div>

              </div>
              <div className="w-33 flex justify-center ">
                <div className="   h-5 w-10 bg-[#0a090d] rounded-md border-2 hover:border-b-0 hover:border-l-2 border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex justify-center items-center  ">
                <div className=" text-white text-[8px]  flex relative   p-4 gap-1 justify-end items-center ">
                <ChevronLeft size={10} className="" />
              </div>
            </div>

            <div className="   h-5 w-10 bg-[#0a090d] rounded-md border-2  hover:border-r-0  hover:border-b-0 hover:border-l-2    border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex justify-center items-center  ">
                <div className=" text-white text-[8px]  flex relative   p-4 gap-1 justify-end items-center ">
                <ChevronDown size={10} className="" />
              </div>
            </div>

            <div className="   h-5 w-10 bg-[#0a090d] rounded-md border-b-2 border-l-2 border-t-2 hover:border-b-0  hover:border-t-2 hover:border-l-2    border-[#525255] shadow-lg shadow-[#9d9b9f] hover:scale-95 transition-all duration-100 hover:shadow-none flex justify-center items-center  ">
                <div className=" text-white text-[8px]  flex relative   p-4 gap-1 justify-end items-center ">
                <ChevronRight size={10} className="" />
              </div>
            </div>
              </div>
            </div>


          </div>


         </div>
      </div>

    </div>
  );
}
