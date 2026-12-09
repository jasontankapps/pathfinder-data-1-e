import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Savagely eviscerate a creature smaller than yourself or throw such a creature from a deadly height."} basicBenefit={"Gain a +1 profane bonus on damage rolls."} benefitIcons={["boost"]} fiendish={{simple:{boon1:"‹spell/create pit› 2/day",boon2:"‹spell/greater oneiric horror› 2/day",boon3:"‹spell/blade barrier› 2/day"}}} type="sahkil_tormentor" />;
};

export default Info;
