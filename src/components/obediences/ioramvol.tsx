import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Partially bury yourself in dirt or gravel while meditating."} basicBenefit={"Gain a +4 profane bonus on saving throws against earth effects and petrification."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/spiked pit› 1/day",boon2:"‹spell/statue› 1/day",boon3:"‹spell/clashing rocks› 1/day"}}} type="asura_rana" />;
};

export default Info;
