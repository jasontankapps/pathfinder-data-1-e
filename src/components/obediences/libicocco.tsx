import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Smash any work of art and scatter its pieces into four opposing corners."} basicBenefit={"Gain a +4 profane bonus on saving throws against transmutation effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/gust of wind› 2/day",boon2:"‹spell/shout› 2/day",boon3:"‹spell/enemy hammer› 2/day"}}} type="malebranche" />;
};

export default Info;
