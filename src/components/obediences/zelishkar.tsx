import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Burn a living creature of at least the size of a cat or infant atop a pyre."} basicBenefit={"Gain a +4 profane bonus on saving throws against fire-based spells and effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/flaming sphere› 2/day",boon2:"‹spell/wall of fire› 2/day",boon3:"‹spell/contagious flame› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
