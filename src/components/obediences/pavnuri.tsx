import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Whisper a personal secret to a stranger."} basicBenefit={"Gain a +4 profane bonus on saving throws against death and negative energy effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/augury› 2/day",boon2:"‹spell/hunger for flesh› 2/day",boon3:"‹spell/legend lore› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
