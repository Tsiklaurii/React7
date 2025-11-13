
type ProfileProps = {
    name: string
    profileImg: string
}

const Profile = ({ name, profileImg }: ProfileProps) => {
    return (
        <div className="max-w-[255px] w-full h-[518px] bg-[#1C204B] rounded-[15px]">
            <div className="bg-[#5747EA] rounded-[15px] h-[354px] p-[37px_32px]">
                <div className="w-[78px] h-[78px] border-[3px] border-white rounded-[50%] mb-[43px]">
                    <img src={profileImg} alt="profileImg" className="rounded-[50%]" />
                </div>
                <p className="mb-[3px] text-[#BBC0FF] font-rubik text-[15px]">Report for</p>
                <h3 className="text-[40px] font-rubik text-[#FFFFFF]">{name}</h3>
            </div>
            <div className="text-[#7078C9] p-[26px_32px] flex flex-col gap-[21px]">
                <p className="cursor-pointer text-[18px] font-rubik hover:text-[#FFFFFF] transition-colors">Daily</p>
                <p className="cursor-pointer text-[18px] font-rubik hover:text-[#FFFFFF] transition-colors">Weekly</p>
                <p className="cursor-pointer text-[18px] font-rubik hover:text-[#FFFFFF] transition-colors">Monthly</p>
            </div>
        </div>
    )
}

export default Profile