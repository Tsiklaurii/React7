
type TaskProps = {
    taskImg: string
    task: string
    hrs: string
    lastWeekHrs: string
}

const Tasks = ({ taskImg, task, hrs, lastWeekHrs }: TaskProps) => {
    return (
        <div className="w-[327px] h-40 overflow-hidden rounded-[15px] xl:w-[255px] xl:h-[244px] relative">
            <img src={taskImg} alt="Task Img" className="absolute w-[327px] xl:w-[255px]" />

            <div className="w-[327px] h-[122px] xl:w-[255px] xl:h-[199px] bg-[#1C204B] rounded-[15px] absolute bottom-0 p-[29px_35px_0px_30px] hover:bg-[#33397A] cursor-pointer transition-colors">
                <div className="flex justify-between items-center">
                    <p className="text-[#FFFFFF] font-rubik text-[18px]">{task}</p>
                    <div className="flex gap-0.5 cursor-pointer">
                        <div className="w-1 h-[5px] bg-[#D8D8D8] rounded-[50%]"></div>
                        <div className="w-1 h-[5px] bg-[#D8D8D8] rounded-[50%]"></div>
                        <div className="w-1 h-[5px] bg-[#D8D8D8] rounded-[50%]"></div>
                    </div>
                </div>
                <div className="flex items-center justify-between xl:flex-col xl:items-start">
                    <h1 className="text-[#FFFFFF] text-[32px] font-rubik xl:text-[56px]">{hrs}hrs</h1>
                    <p className="text-[#BBC0FF] font-rubik text-[15px]">Last Week - {lastWeekHrs}hrs</p>
                </div>
            </div>
        </div>
    )
}

export default Tasks