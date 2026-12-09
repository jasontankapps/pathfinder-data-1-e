import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Meditate in a basement or cellar (preferably one that does not belong to you)."} basicBenefit={"Gain a +4 profane bonus on all saving throws attempted while in complete darkness."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/darkness› 2/day",boon2:"‹spell/acid pit› 2/day",boon3:"‹spell/phobia› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
