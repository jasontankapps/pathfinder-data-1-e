import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Don the guise of a nonevil priest, and spend 1 hour proselytizing and distributing poisoned food to the poor."} basicBenefit={"Gain a +4 profane bonus on saving throws against spells with the chaotic or good descriptors."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/deeper darkness› 1/day",boon2:"‹spell/plane shift› 1/day",boon3:"‹spell/imprisonment› 1/day"}}} type="asura_rana" />;
};

export default Info;
