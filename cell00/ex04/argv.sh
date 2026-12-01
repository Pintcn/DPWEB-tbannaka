#!/bin/sh
if [ $# -eq 0 ]
then
	echo "No arguments supplied"
	exit 0
fi

[ $# -ge 1 ] && echo "$1"
[ $# -ge 2 ] && echo "$2"
[ $# -ge 3 ] && echo "$3"
