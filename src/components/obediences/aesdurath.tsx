import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={112} basicObedience={"Eat a portion of a being killed by magic."} basicBenefit={"Gain a +4 profane bonus on saving throws against death effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/death knell› 2/day",icons1:["magic"],boon2:"‹spell/animate dead› 2/day",icons2:["magic"],boon3:"‹spell/circle of death› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;
