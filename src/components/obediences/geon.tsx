import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Ingest drugs that put you in a nightmarish fugue state for an hour."} basicBenefit={"Gain a +4 profane bonus on saving throws and checks involving mounts and mounted combat."} benefitIcons={["def","boost"]} fiendish={{simple:{boon1:"‹feat/extended› ‹spell/mount› 2/day",icons1:["magic"],boon2:"extended ‹spell/phantom steed› 2/day",icons2:["magic"],boon3:"‹spell/night terrors› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;
