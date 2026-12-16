import Obediences from '../Obediences';

const Info = () => {
	return <Obediences source="Book of the Damned" sourcePage={111} basicObedience={"Partially bury yourself in dirt or gravel while meditating."} basicBenefit={"Gain a +4 profane bonus on saving throws against earth effects and petrification."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/spiked pit› 1/day",icons1:["magic"],boon2:"‹spell/statue› 1/day",icons2:["magic"],boon3:"‹spell/clashing rocks› 1/day",icons3:["magic"]}}} type="asura_rana" />;
};

export default Info;
