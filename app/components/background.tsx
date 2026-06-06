import Image from 'next/image';
import image from '@/app/assets/office-picture.webp';

export default function Background() {
	return (
		<figure className='pointer-events-none absolute top-0 left-0 w-full h-full'>
			<Image alt='' src={image} className='object-cover w-full h-full' />
		</figure>
	);
}
