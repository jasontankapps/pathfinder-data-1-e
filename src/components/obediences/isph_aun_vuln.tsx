import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={129} basicObedience={"Consume a handful of live parasites or infested flesh."} basicBenefit={"Gain a +4 profane bonus on saving throws against disease and parasitic infestations."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/summon swarm› 2/day",boon2:"‹spell/fleshworm infestation› 2/day",boon3:"‹spell/plague storm› 2/day"}}} type="qlippoth_lord" />;
};

export default Info;
