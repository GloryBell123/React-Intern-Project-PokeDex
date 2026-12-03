const Container = () => {
    return (
        <div className="flex flex-col border-3 border-gray-300 rounded-lg p-2 hover:border-red-500 hover:border-2 bg-white">
            <div className="bg-[#efece7] py-20 rounded-lg"></div>

            <div className="text-[15px] bg-[#efece7] mt-3 py-5 w-[70%] rounded-lg"></div>

            <div className="my-3 bg-[#efece7] py-5 w-[50%] rounded-lg">
            </div>
        </div>
    )
}

export default function IsLoading() {
    return (
    <div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 animate-[pulse_0.5s_ease-in-out_infinite]">
            <Container /> <Container /> <Container />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-4 animate-[pulse_0.5s_ease-in-out_infinite]">
            <Container /> <Container />
        </div>
    </div>
    )
}