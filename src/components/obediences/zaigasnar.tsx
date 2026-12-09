import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Repeatedly cut a murdered victim's name into your flesh."} basicBenefit={"Gain a +4 profane bonus on saving throws against effects that cause pain or slashing damage."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/alter self› 2/day",boon2:"‹feat/extended› ‹spell/keen edge› 2/day",boon3:"‹spell/blade barrier› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
