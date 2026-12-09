import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Meditate while cutting your flesh."} basicBenefit={"Gain a +4 profane bonus on saving throws against transmutation effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/alter self› 2/day",boon2:"‹spell/fear› 2/day",boon3:"‹spell/lash of the astradaemon› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
