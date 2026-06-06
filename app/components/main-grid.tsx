import Image from 'next/image';

import chatGPTIcon from '@/app/assets/chatgpt-icon.svg';

export default function MainGrid() {
	return (
		<div className='absolute top-0 left-0 z-50'>
			<div className='grid grid-cols-2 gap-5 pt-6 pl-6'>
				<button className='flex flex-col gap-2 items-center w-full cursor-pointer'>
					<Image className='w-11 h-11' src={chatGPTIcon} alt='My Projects' style={{ filter: 'opacity(1)' }} />
					<p
						className='text-white text-xs font-normal py-px px-1'
						style={{
							backgroundColor: 'transparent',
							textShadow: 'rgb(1, 1, 1) 0px 1px 1px, rgb(0, 0, 0) 0px 0px 4px;',
						}}>
						ChatGPT
					</p>
				</button>
			</div>
		</div>
	);
}
