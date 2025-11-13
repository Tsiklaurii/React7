
type ProfileProps = {
    name: string
    profileImg: string
}

const Profile = ({ name, profileImg }: ProfileProps) => {
    return (
        <div className="w-[327px] xl:max-w-[255px] xl:w-full xl:h-[518px] bg-[#1C204B] rounded-[15px]">
            <div className="flex-row gap-5 flex xl:flex-col xl:gap-0 bg-[#5747EA] rounded-[15px] xl:h-[354px] p-[37px_32px]">
                <div className="w-16 h-16 xl:w-[78px] xl:h-[78px] border-[3px] border-white rounded-[50%] xl:mb-[43px]">
                    <img src={profileImg} alt="profileImg" className="rounded-[50%]" />
                </div>
                <div>
                    <p className="mb-[3px] text-[#BBC0FF] font-rubik text-[15px]">Report for</p>
                    <h3 className="text-[24px] xl:text-[40px] font-rubik text-[#FFFFFF]">{name}</h3>
                </div>
            </div>
            <div className="flex flex-row justify-around p-[24px_32px] text-[#7078C9] xl:p-[26px_32px] xl:flex xl:flex-col gap-[21px]">
                <p className="cursor-pointer text-[18px] font-rubik hover:text-[#FFFFFF] transition-colors">Daily</p>
                <p className="cursor-pointer text-[18px] font-rubik hover:text-[#FFFFFF] transition-colors">Weekly</p>
                <p className="cursor-pointer text-[18px] font-rubik hover:text-[#FFFFFF] transition-colors">Monthly</p>
            </div>
        </div>
    )
}

export default Profile