
const productFiles = [
    "ac_air_scissor.jpg", "ac_cooler.jpg", "ac_cooler_relay.jpg", "ac_radiator.jpg", "accord_light_sensor.jpg",
    "air_shock_absorber.jpg", "belt_tensioner_assist.jpg", "bmw_emblem.jpg", "brake_pad_slot.jpg", "cabin_glass_wiper.jpg",
    "car_ac_cooler.jpg", "car_ac_cooler_2.jpg", "car_ac_cooler_3.jpg", "car_air_conditioner.jpg", "car_air_cooler.jpg",
    "car_air_cooler_2.jpg", "car_air_filter.jpg", "car_air_vent.jpg", "car_alarm_key.jpg", "car_coolant.jpg",
    "car_coolant_2.jpg", "car_coolant_3.jpg", "car_coolant_4.jpg", "car_cooler.jpg", "car_cooler_fan.jpg",
    "car_cooling_system_partsjpg.jpg", "car_fuel_pump.jpg", "car_ignition_valve.jpg", "car_intercooler.jpg", "car_key_pin.jpg",
    "car_media_screen.jpg", "car_oil_motor.jpg", "car_part_photo.jpg", "car_part_polar.jpg", "car_radiator.jpg",
    "car_radiator_2.jpg", "car_radiator_3.jpg", "car_radiator_4.jpg", "car_radiator_cooler.jpg", "car_screen.jpg",
    "car_spark_plug.jpg", "car_suspension_helper.jpg", "car_water_cooler.jpg", "car_water_cooler_2.jpg", "car_window_wiper.jpg",
    "car_wiper.jpg", "car_wiper_2.jpg", "car_wipers.jpg", "car_wipers_2.jpg", "central_radiator.jpg", "coolant_temp_sensor.jpg",
    "electronic_connector_capacitor.jpg", "engine_air_filter.jpg", "engine_coolant.jpg", "engine_heat_sink.jpg", "engine_mount_belt.jpg",
    "engine_oil.jpg", "engine_oil_2.jpg", "engine_oil_20w50.jpg", "engine_oil_3.jpg", "engine_oil_4.jpg",
    "engine_oil_5.jpg", "engine_oil_box.jpg", "engine_oil_filter.jpg", "engine_radiator.jpg", "fan_cooler_motor.jpg",
    "filter_connection_ring.jpg", "flex_wire_electronics.jpg", "front_sash_stay.jpg", "front_shock.jpg", "front_toyota_camry_stabilizer.jpg",
    "front_wiper.jpg", "front_wiper_blade.jpg", "front_wipers.jpg", "fuel_distributor.jpg", "fuel_filter.jpg",
    "fuel_filter_car.jpg", "fuel_pump.jpg", "fuel_pump_2.jpg", "fuel_pump_toyota.jpg", "gear_rust_remover.jpg",
    "halogen_light.jpg", "heatexchanger_radiator.jpg", "ignition_connector.jpg", "ignition_sensor.jpg", "ignition_sparkplug.jpg",
    "interior_plastic_cleaner.jpg", "leak_pump.jpg", "math_flex_part.jpg", "mbrd_may_toyota.jpg", "meksb_mhrek.jpg",
    "microfiber_towel.jpg", "mosaed_zarabi_car.jpg", "motor_anticorrosion.jpg", "motor_signal_sensor_issue.jpg", "motul_4000_oil.jpg",
    "motul_6100_oil.jpg", "motul_8100_oil.jpg", "motul_engine_oil.jpg", "motul_engine_oil_2.jpg", "mubadra_mbrd_mkif.jpg",
    "nissan_radio_cooler.jpg", "nissan_sunny_strut.jpg", "oil_belt.jpg", "oil_belt_2.jpg", "periodic_blade_gear.jpg",
    "publics_load_sensor.jpg", "radar_mbrd.jpg", "radiator.jpg", "radiator_2.jpg", "radiator_3.jpg",
    "radiator_coolant.jpg", "radiator_coolant_2.jpg", "radiator_coolant_3.jpg", "radiator_cooler.jpg", "radiator_cooler_2.jpg",
    "radiator_cooler_3.jpg", "radiator_cooler_4.jpg", "radiator_cooler_5.jpg", "radiator_cooler_6.jpg", "radiator_cooler_7.jpg",
    "radiator_cooler_8.jpg", "radiator_cooler_water.jpg", "radiator_cooler_water_2.jpg", "radiator_engine.jpg", "radiator_evaporator.jpg",
    "radiator_fan.jpg", "radiator_heat_exchanger.jpg", "radiator_heater.jpg", "radiator_initiative.jpg", "radiator_nissan.jpg",
    "radiator_water_connector.jpg", "radiator_water_cooler.jpg", "radiator_water_cooler_2.jpg", "radiator_water_cooler_3.jpg", "radio_cooler.jpg",
    "radio_cooler_2.jpg", "radio_toyota_corolla_cooling.jpg", "rear_shock_toyota.jpg", "sensor_motor_controller.jpg", "shock_absorber_fork.jpg",
    "side_mirror.jpg", "spark_plug.jpg", "spark_plug_2.jpg", "spark_plug_3.jpg", "spark_plug_4.jpg",
    "spark_plug_insulator.jpg", "spark_plug_piston.jpg", "spark_plug_sensor.jpg", "steering_wheel_rag.jpg", "synthetic_oil.jpg",
    "synthetic_oil_2.jpg", "timing_belt.jpg", "timing_belt_2.jpg", "timing_belt_3.jpg", "timing_belt_4.jpg",
    "tire_size.jpg", "toyota_air_distributor.jpg", "toyota_antenna_reader.jpg", "toyota_corolla_jack.jpg", "toyota_corolla_radiator.jpg",
    "toyota_fuel_injector.jpg", "toyota_motor_sensor.jpg", "toyota_side_mirror.jpg", "toyota_sun_sensor.jpg", "toyota_wiper.jpg",
    "truck_belt_clamp.jpg", "tussa_marathon_belt.jpg", "vehicle_load_sensor.jpg", "water_cooler.jpg", "water_cooler_2.jpg",
    "water_cooler_radiator.jpg", "water_radiator.jpg", "water_radio.jpg", "windshield_wiper.jpg", "wiper_blade.jpg",
    "wiper_holder.jpg", "wireless_charger_machine.jpg"
];

function translateName(filename) {
    const name = filename.replace('.jpg', '').replace(/_/g, ' ').toLowerCase();

    let nameAr = "";

    // Wipers & Glass
    if (name.includes('wiper')) nameAr = "Found";
    else if (name.includes('oil') || name.includes('coolant')) nameAr = "Found";
    else if (name.includes('filter')) nameAr = "Found";
    else if (name.includes('radiator') || name.includes('cooler') || name.includes('fan') || name.includes('intercooler')) nameAr = "Found";
    else if (name.includes('shock') || name.includes('absorber') || name.includes('strut') || name.includes('suspension') || name.includes('stabilizer')) nameAr = "Found";
    else if (name.includes('brake')) nameAr = "Found";
    else if (name.includes('belt')) nameAr = "Found";
    else if (name.includes('spark') || name.includes('plug') || name.includes('ignition')) nameAr = "Found";
    else if (name.includes('pump')) nameAr = "Found";
    else if (name.includes('valve')) nameAr = "Found";
    else if (name.includes('distributor')) nameAr = "Found";
    else if (name.includes('sensor')) nameAr = "Found";
    else if (name.includes('relay')) nameAr = "Found";
    else if (name.includes('screen') || name.includes('media')) nameAr = "Found";
    else if (name.includes('key') || name.includes('alarm')) nameAr = "Found";
    else if (name.includes('charger')) nameAr = "Found";
    else if (name.includes('light') || name.includes('lamp') || name.includes('halogen')) nameAr = "Found";
    else if (name.includes('mirror')) nameAr = "Found";
    else if (name.includes('cleaner') || name.includes('remover') || name.includes('anticorrosion')) nameAr = "Found";
    else if (name.includes('towel') || name.includes('rag')) nameAr = "Found";
    else if (name.includes('jack')) nameAr = "Found";
    else if (name.includes('emblem')) nameAr = "Found";
    else if (name.includes('vent')) nameAr = "Found";
    else if (name.includes('tire')) nameAr = "Found";

    // Catch-all Generic
    if (!nameAr) {
        if (name.includes('air')) nameAr = "Found";
        else if (name.includes('motor')) nameAr = "Found";
        else nameAr = ""; // THIS IS THE UNIDENTIFIED ONE
    }

    return nameAr;
}

const unknownFiles = productFiles.filter(f => translateName(f) === "");
console.log(JSON.stringify(unknownFiles));
