import Image from 'next/image';
import styles from './styles.module.css';

import startIcon from '@/app/assets/windows.png';
import clippy from '@/app/assets/clippy.gif';

export default function Footer() {
	return (
		<footer className={`absolute bottom-0 ${styles.footerGradient} shadow-footer w-full z-50`}>
			<div className='h-8 flex items-center'>
				<div className='flex items-center h-full overflow-hidden'>
					<button
						className={`text-white ${styles.startButton} min-w-24 font-franklin italic text-lg h-8 select-none cursor-pointer`}>
						<div className='flex items-center gap-px pr-5 pl-2 h-8'>
							<Image alt='' className='items-center mt-1 w-6' src={startIcon} /> <span>start</span>
						</div>
					</button>
					<div className='flex w-10/12 h-full ml-px sm:ml-2 sm:gap-0.5'></div>
				</div>
			</div>

			<div className='absolute bottom-10 right-5 z-50 flex items-end'>
				<Image alt='' width={96} height={90} src={clippy} />
			</div>
		</footer>
	);
}
