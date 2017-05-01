 //Canadian GeoNames Search Service API http://www.nrcan.gc.ca/earth-sciences/geography/place-names/tools-applications/9249
 (function($, wb) {
     "use strict";

     var $document = wb.doc,
         provSelector = "#province",
         cityInput = $("#city"),
         theCountry = $("input[name=country]:checked").val() || 'CA',
         geoService;

     //Set fields for the default country (CA) on load
     setCountry(theCountry);

     //Reset fields when country selection has been changed
     $('input[type=radio][name=country]').change(function() {

         theCountry = $("input[name=country]:checked").val();
         setCountry(theCountry);
     });

     $document.on("ajax-fetched.wb", provSelector, function(event) {
         var dataList = $("#" + cityInput.attr("list")),
             cities = wb.ielt10 ? event.fetch.response.data : event.fetch.response.items,
             lenCities = cities.length,
             options = "",
             indCity, city;
         dataList.empty();
         for (indCity = 0; indCity !== lenCities; indCity += 1) {
             city = cities[indCity];
             options += "<option label=\"" + city.name + "\" value=\"" + city.name + "\"></option>";
         }
         if (wb.ielt10) {
             options = "<select>" + options + "</select>";
         }
         dataList.append(options);
         cityInput.trigger("wb-update.wb-datalist");
     });

     $(window).keydown(function(event) {
         if (event.keyCode == 13) {
             event.preventDefault();
             return false;
         }
     });

     //Display the cities list when a Canadian Province is selected
      $document.on("change", provSelector, function(event) {
         var provCode = event.target.value;
         var provSelected = (provCode === '') ? true : false;
         $('#city').attr('disabled', provSelected);
         $(this).trigger({
             type: "ajax-fetch.wb",
             fetch: {
                 url: encodeURI("http://geogratis.gc.ca/services/geoname/" + document.documentElement.lang + "/geonames.json?concise=TOWN,VILG,CITY&sort-field=name&num=1000&province=" + provCode),
                 dataType: wb.ielt10 ? "jsonp" : "json",
                 jsonp: wb.ielt10 ? "callback" : null
             }

         });
         cityInput.get(0).value = "";
     });


     //The function adjusts the form for the selected country
     function setCountry(country) {
         $('#province').html('');
         $('#city').removeAttr('disabled');
         $('#otherCountryName').attr('disabled', 'true');
         $('#region').attr('class', 'hidden');
         $('#province').attr('class', 'form-control');
         if (country === "CA") {
             geoService = 'http://geogratis.gc.ca/services/geoname/' + document.documentElement.lang + '/codes/province.json?sort-field=description&concise=PROV';
             $('#regionLabel').attr('for', 'province');
             $('#regionLabel').html('Province');
             $('#city').attr('disabled', 'true');
             setRegions(geoService);
         }
         else if (country === "US") {
             geoService = './custom/json/US-states.json';
             $('#regionLabel').html('State');
             $('#regionLabel').attr('for', 'state');
             setRegions(geoService);
         } else {
             $('#region').attr('class', 'form-control');
             $('#province').attr('class', 'hidden');
             $('#regionLabel').attr('for', 'region');
             $('#regionLabel').html('Region');
             $('#otherCountryName').removeAttr('disabled');
         }
     }

      //The setRegions function gets States/Provinces and builds a select box
      function setRegions(geoService) {
         $.getJSON(geoService, function(data) {
             var options = '<option>Select</option>';
             console.log(data);
             jQuery.each(data.definitions, function(i, prov) {
                 var isProvince = (['72', '73'].indexOf(prov.code) < 0); //exclude International Waters and Undersea Feature
                 if (isProvince) {
                     options += "<option  value=\"" + prov.code + "\">" + prov.description + "</option>";
                 }

             });
             $('#province').append(options);
         });
         return true;
     }
 })(jQuery, wb);