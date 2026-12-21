import { lazy } from 'react';
import { useParams } from 'wouter';
import data from '../json/_GEN_ability.json';
import ErrorPage from './ErrorPage';

type ID = keyof typeof data;

const ClassAbilityGroup1Page = lazy(() => import("./ClassAbilityGroup1Page"));
const ClassAbilityGroup2Page = lazy(() => import("./ClassAbilityGroup2Page"));
const ClassAbilityGroup3Page = lazy(() => import("./ClassAbilityGroup3Page"));
const ClassAbilityGroup4Page = lazy(() => import("./ClassAbilityGroup4Page"));
const ClassAbilityGroup5Page = lazy(() => import("./ClassAbilityGroup5Page"));
const ClassAbilityGroup6Page = lazy(() => import("./ClassAbilityGroup6Page"));
const ClassAbilityGroup7Page = lazy(() => import("./ClassAbilityGroup7Page"));
const ClassAbilityGroup8Page = lazy(() => import("./ClassAbilityGroup8Page"));
const ClassAbilityGroup9Page = lazy(() => import("./ClassAbilityGroup9Page"));

const pages = [
	({id}: {id: ID}) => <ClassAbilityGroup1Page id={id} />,
	({id}: {id: ID}) => <ClassAbilityGroup2Page id={id} />,
	({id}: {id: ID}) => <ClassAbilityGroup3Page id={id} />,
	({id}: {id: ID}) => <ClassAbilityGroup4Page id={id} />,
	({id}: {id: ID}) => <ClassAbilityGroup5Page id={id} />,
	({id}: {id: ID}) => <ClassAbilityGroup6Page id={id} />,
	({id}: {id: ID}) => <ClassAbilityGroup7Page id={id} />,
	({id}: {id: ID}) => <ClassAbilityGroup8Page id={id} />,
	({id}: {id: ID}) => <ClassAbilityGroup9Page id={id} />,
]

const ClassAbilityPage: React.FC = () => {

	const { id } = useParams<{id:ID}>();

	const Page = pages[id ? ((data[id] || 1) - 1) : 0] || ErrorPage;

	return <Page id={id || "not_found"} />;

};

export default ClassAbilityPage;
