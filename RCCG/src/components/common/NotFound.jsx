import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Layout from '../layout/Layout.jsx'
import PageIntro from './PageIntro.jsx'

export default function NotFound() { return <Layout><PageIntro eyebrow="PAGE NOT FOUND" title="We couldn't find that page." text="The page you are looking for may have moved or may not exist." /><section className="section text-center"><Link to="/" className="btn btn-primary">Return home <ArrowRight size={16} /></Link></section></Layout> }
