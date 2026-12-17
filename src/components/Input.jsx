const Input = ({ icon: Icon, className = "", ...props }) => {
	return (
		<div className="relative mb-6">
			<div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
				<Icon className="size-5 text-[#5A7061]" />
			</div>
			<input
				{...props}
				className={`w-full pl-10 pr-3 py-2 bg-white bg-opacity-90 rounded-lg border border-gray-700 focus:border-[#5A7061] focus:ring-2 focus:ring-[#5A7061] text-[#321e12] placeholder-[#6b5d52] transition duration-200 ${className}`}
			/>
		</div>
	);
};
export default Input;
