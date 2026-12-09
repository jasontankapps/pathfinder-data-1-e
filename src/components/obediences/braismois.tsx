import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Craft a one-sided contract."} basicBenefit={"Gain a +4 profane bonus on saving throws against mind-affecting effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/detect thoughts› 2/day",boon2:"‹spell/charm monster› 2/day",boon3:"‹spell/geas/quest› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
