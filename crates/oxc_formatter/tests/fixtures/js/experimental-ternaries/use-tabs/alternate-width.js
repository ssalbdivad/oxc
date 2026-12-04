// The tab after `:` is zero width, as in Prettier, so each alternate fits up to 2 columns past
// what a counted tab would allow at printWidth 80
function f() {
	return Array.isArray(value) || typeof value === "string" ?
			[...value]
		:	this.reject(spread, ctx, "spreads a value other than an array or stringx")
}
function g() {
	return Array.isArray(value) || typeof value === "string" ?
			[...value]
		:	this.reject(spread, ctx, "spreads a value other than an array or stringxy")
}
