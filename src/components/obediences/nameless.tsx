import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Erase evidence of your deeds or compel a sentient creature to act against its own interests for your benefit."} basicBenefit={"Gain a +2 profane bonus on Will saving throws."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/ghost whip› 2/day",boon2:"‹spell/charm monster› 2/day",boon3:"‹spell/mass suggestion› 2/day"}}} type="sahkil_tormentor" />;
};

export default Info;
