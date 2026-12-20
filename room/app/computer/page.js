import { Jersey_15 } from 'next/font/google';
import Computer from './Computer';
import './os.css';

const pixel = Jersey_15({ weight: '400', subsets: ['latin'], variable: '--pixel' });

export const metadata = {
  title: "Manas Upadhyay's old computer",
  description: 'A 90s computer drawn in 3D, with a desktop that works. Films and 3D work are programs; there is also paint, a game and a recycle bin.',
};

export default function Page() {
  return <div className={pixel.variable}><Computer /></div>;
}
