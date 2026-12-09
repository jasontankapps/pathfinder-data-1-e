import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Spend 1 hour recording reasons you deserve another's treasured heirloom and devising ways to steal it for yourself."} basicBenefit={"Gain a +4 profane bonus to your CMD against ‹rule/disarm› and ‹rule/steal› combat maneuvers."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/clairaudience/clairvoyance› 1/day",boon2:"‹spell/greater scrying› 1/day",boon3:"‹spell/foresight› 1/day"}}} type="asura_rana" />;
};

export default Info;
