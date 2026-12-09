import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Use the harvested teeth or claws of a fearsome predator to shred the flesh of a creature you recently killed."} basicBenefit={"Gain a +4 profane bonus on saving throws against force effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/summon nature's ally II› 2/day",boon2:"‹spell/summon nature's ally IV› 2/day",boon3:"‹spell/summon nature's ally VI› 2/day"}}} type="malebranche" />;
};

export default Info;
