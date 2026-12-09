import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Score an unblemished section of your own flesh with ugly and asymmetrical cuts."} basicBenefit={"Gain a +4 profane bonus on saving throws against polymorph effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/inflict serious wounds› 1/day",boon2:"‹spell/mass inflict serious wounds› 1/day",boon3:"‹spell/implosion› 1/day"}}} type="infernal_duke" />;
};

export default Info;
