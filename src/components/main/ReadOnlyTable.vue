<template class="ma-5">
    <div class="d-flex flex-column">
        <v-dialog v-model="dialogInfo" max-width="1000px">
            <v-card>
                <v-card-text>
                    <v-container>
                        <div>
                            <slot name="info" v-bind:selectedItem="selectedItem"></slot>
                        </div>
                    </v-container>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="blue-darken-1" variant="text" @click="closeInfo()">OK</v-btn>
                    <v-spacer></v-spacer>
                </v-card-actions>
            </v-card>
        </v-dialog>
        <v-card-title>
        </v-card-title>
        <v-text-field v-model="after" label="After [yyyy-mm-dd]"></v-text-field>
        <v-btn @click="getResults()" color="primary">
            Get
        </v-btn>
        <v-text-field class="mt-4" v-model="search" label="Search" single-line hide-details></v-text-field>
        <v-data-table :search="search" :footer-props="{ 'items-per-page-text': '' }"
            :no-data-text="$t('No data available')" :headers="displayedHeaders" :items="tableItems" class="elevation-1"
            :items-per-page="100">
            <template v-slot:[`item.${header.value}`]="{ item }"
                v-for="header in internalHeaders.filter(x => x.clickable)" :key="header.value">
                <a @click="openInfo(item)">{{ item[header.value] }}</a>
            </template>
            <template v-slot:[`item.${header.value}`]="{ item }"
                v-for="header in internalHeaders.filter(x => x.type === 'date')" :key="header.value">
                {{ formatDate(item[header.value]) }}
            </template>
        </v-data-table>
    </div>
</template>

<script>
import StaticDataService from "@/services/StaticDataService.js";
import { formatDate, getNDaysAgo } from "@/helpers";

export default {
    data() {
        return {
            search: "",
            loading: false,
            dialogInfo: false,
            tableItems: [],
            selectedItem: {},
            after: '',
        };
    },
    props: {
        tableName: {
            type: String,
        },
        headers: {
            type: Array,
        },
        initialN: {
            type: Number,
            default: () => 5,
        }
    },
    computed: {
        internalHeaders() {
            const headers = this.headers.map((header) => ({
                sortable: true,
                align: "left",
                value: header.name,
                type: header.type,
                clickable: header.clickable,
                title: header.name.replace(/_/g, " "),
                hide: header.hide
            }));
            headers.push({ value: "actions", width: "300px" });
            return headers;
        },
        displayedHeaders() {
            return this.internalHeaders.filter(h => !h.hide)
        },

    },
    async mounted() {
        this.after = getNDaysAgo(this.initialN)
        await this.getResults();

    },
    methods: {
        getResults: async function () {
            this.tableItems = (
                await StaticDataService.getAfterTime(this.tableName, this.after)
            ).data;
        },
        formatDate,
        openInfo(item) {
            this.selectedItem = item;
            this.dialogInfo = true;
        },
        closeInfo() {
            this.selectedItem = {};
            this.dialogInfo = false;
        },

    },
};
</script>